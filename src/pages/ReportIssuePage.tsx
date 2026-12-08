import {
  CheckCircle2,
  ImagePlus,
  LocateFixed,
  MapPin,
  Send,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { PriorityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { Input, Select, Textarea } from '@/components/ui/FormControls';
import { useCivicStore } from '@/hooks/useCivicStore';
import type {
  ComplaintAttachment,
  ComplaintCategory,
  ComplaintPriority,
} from '@/types/complaint';
import { cn } from '@/utils/cn';
import {
  CATEGORY_META,
  MOCK_LOCATION_PRESETS,
  PRIORITY_META,
  WARDS,
} from '@/utils/formatters';

export function ReportIssuePage() {
  const navigate = useNavigate();
  const { createComplaint, currentUser } = useCivicStore();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ComplaintCategory>('roads');
  const [priority, setPriority] = useState<ComplaintPriority>('medium');
  const [ward, setWard] = useState<string>(currentUser.ward || WARDS[0]);
  const [address, setAddress] = useState('512 Market St, Westbound Bay');
  const [landmark, setLandmark] = useState('Central Metro Plaza');
  const [coordinatesLabel, setCoordinatesLabel] = useState('37.7897° N, 122.4014° W');
  const [description, setDescription] = useState('');
  const [pinCoords, setPinCoords] = useState({ x: 48, y: 42 });
  const [attachments, setAttachments] = useState<ComplaintAttachment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files)
      .slice(0, Math.max(0, 4 - attachments.length))
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result !== 'string') return;
          const previewUrl = reader.result;
          setAttachments((prev) =>
            prev.length >= 4
              ? prev
              : [
                  ...prev,
                  {
                    id: `upload-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                    name: file.name,
                    previewUrl,
                    caption: `${Math.max(1, Math.round(file.size / 1024))} KB uploaded image`,
                  },
                ],
          );
        };
        reader.readAsDataURL(file);
      });
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const applyMockPreset = (presetIndex: number) => {
    const preset = MOCK_LOCATION_PRESETS[presetIndex];
    if (!preset) return;
    setAddress(preset.address);
    setWard(preset.ward);
    setLandmark(preset.landmark);
    setCoordinatesLabel(preset.coordinatesLabel);
    setPinCoords({ x: preset.mapX, y: preset.mapY });
  };
   
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError(null);

  if (title.trim().length < 8) {
    setError('Please enter a clear issue title (at least 8 characters).');
    return;
  }
  if (address.trim().length < 5) {
    setError('Please enter the street address or intersection.');
    return;
  }
  if (description.trim().length < 20) {
    setError('Please provide at least 20 characters describing the issue.');
    return;
  }

  setSubmitting(true);

  try {
    const created = await createComplaint({
      title,
      description,
      category,
      priority,
      address,
      ward,
      landmark,
      coordinatesLabel,
      mapX: pinCoords.x,
      mapY: pinCoords.y,
      attachments,
    });

    navigate(`/complaints/${created.id}`);
  } catch (err) {
    console.error('Complaint submission failed:', err);
    setError(
      err instanceof Error
        ? err.message
        : 'Unable to submit complaint. Please try again.',
    );
  } finally {
    setSubmitting(false);
  }
};

  return (
    <DashboardShell
      portal="citizen"
      title="Report a Civic Issue"
      subtitle="Structured service request with category routing, photo preview, and mock location pin"
    >
      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-[#DC2626]"
            >
              {error}
            </div>
          )}

          {/* Section 1: Category Selection with Icons */}
          <Card>
            <CardHeader>
              <CardTitle>1. Select Issue Category</CardTitle>
              <CardDescription>
                Choose the department domain so your report enters the right dispatch queue
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {(Object.keys(CATEGORY_META) as ComplaintCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                const Icon = meta.icon;
                const selected = category === cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      'flex flex-col items-start rounded-xl border p-4 text-left transition-all duration-150 cursor-pointer',
                      selected
                        ? 'border-[#2563EB] bg-blue-50/60 ring-2 ring-[#2563EB]/15'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70',
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-9 w-9 items-center justify-center rounded-lg',
                        selected
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-slate-100 text-slate-600',
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-900">
                      {meta.shortLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Section 2: Description & Urgency */}
          <Card>
            <CardHeader>
              <CardTitle>2. Issue Details &amp; Priority</CardTitle>
              <CardDescription>
                Provide a concise headline and clear safety context for field crews
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                id="issue-title"
                label="Issue headline"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Collapsed storm grate blocking Market St bike lane"
                required
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  id="issue-priority"
                  label="Urgency level"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as ComplaintPriority)}
                >
                  {(Object.keys(PRIORITY_META) as ComplaintPriority[]).map((p) => (
                    <option key={p} value={p}>
                      {PRIORITY_META[p].label}
                    </option>
                  ))}
                </Select>

                <Select
                  id="issue-ward"
                  label="Municipal ward"
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                >
                  {WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </Select>
              </div>

              <Textarea
                id="issue-description"
                label="Detailed description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe hazard severity, obstructed lanes/sidewalks, and how long it has persisted..."
                hint="Minimum 20 characters required for triage."
                required
              />
            </CardContent>
          </Card>

          {/* Section 3: Image Upload Preview */}
          <Card>
            <CardHeader>
              <CardTitle>3. Photo Evidence Preview</CardTitle>
              <CardDescription>
                Upload up to 4 images to preview them before submitting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-7 text-center transition-colors hover:border-[#2563EB] hover:bg-blue-50/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB]">
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-2.5 text-sm font-semibold text-slate-800">
                  Click to upload photos
                </span>
                <span className="mt-0.5 text-xs text-slate-500">
                  PNG, JPG, or WebP ({attachments.length}/4 attached)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {attachments.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {attachments.map((att) => (
                    <div
                      key={att.id}
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <img
                        src={att.previewUrl}
                        alt={att.name}
                        className="h-36 w-full object-cover"
                      />
                      <div className="flex items-center justify-between gap-2 px-3 py-2">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {att.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {att.caption}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAttachment(att.id)}
                          className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-[#DC2626] cursor-pointer"
                          aria-label={`Remove ${att.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Section 4: Mock Location Picker */}
          <Card>
            <CardHeader>
              <CardTitle>4. Location &amp; Temporary Mock Pin</CardTitle>
              <CardDescription>
                Choose a mock preset or click the spatial grid to place a pin (Google Maps integrates later)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {MOCK_LOCATION_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyMockPreset(idx)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                  >
                    <LocateFixed className="h-3 w-3" aria-hidden="true" />
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="issue-address"
                  label="Street address or intersection"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g., 240 Oak St & 4th Ave"
                  required
                />
                <Input
                  id="issue-landmark"
                  label="Nearby landmark (optional)"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g., Opposite Midtown Library"
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-medium">
                    Temporary Mock Location Grid (click to reposition pin)
                  </span>
                  <span className="font-mono text-slate-500">
                    {coordinatesLabel} · ({pinCoords.x}%, {pinCoords.y}%)
                  </span>
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                    const clampedX = Math.max(8, Math.min(92, x));
                    const clampedY = Math.max(8, Math.min(92, y));
                    setPinCoords({ x: clampedX, y: clampedY });
                    setCoordinatesLabel(
                      `37.${770 + clampedY}° N, 122.${380 + clampedX}° W`,
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setPinCoords({ x: 50, y: 50 });
                    }
                  }}
                  className="relative h-44 w-full cursor-crosshair overflow-hidden rounded-xl border border-slate-200 bg-[#172554]"
                >
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
                      backgroundSize: '24px 24px',
                    }}
                  />
                  <div
                    style={{ left: `${pinCoords.x}%`, top: `${pinCoords.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg ring-4 ring-blue-400/35">
                      <MapPin className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sticky Submission Summary */}
        <div className="space-y-6 lg:col-span-4">
          <Card className="lg:sticky lg:top-24">
            <CardHeader>
              <CardTitle>Submission Summary</CardTitle>
              <CardDescription>
                Verify routing and location before submitting
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 rounded-xl bg-[#F8FAFC] p-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Department</span>
                  <span className="text-right font-semibold text-slate-900">
                    {CATEGORY_META[category].department}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Priority</span>
                  <PriorityBadge priority={priority} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Ward</span>
                  <span className="text-right font-medium text-slate-800">
                    {ward}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Location</span>
                  <span className="truncate max-w-[160px] font-medium text-slate-800">
                    {address || 'Pending'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">Photos</span>
                  <span className="font-medium text-slate-800">
                    {attachments.length} attached
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>
                  Generates an immediate tracking code and adds your report to the
                  live queue.
                </span>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                className="w-full"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Submit Civic Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </DashboardShell>
  );
}
