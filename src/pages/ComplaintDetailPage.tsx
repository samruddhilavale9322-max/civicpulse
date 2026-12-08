import {
  ArrowLeft,
  Building2,
  Clock,
  Expand,
  MapPin,
  MessageSquare,
  Send,
  ThumbsUp,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ComplaintTimeline } from '@/components/complaints/ComplaintTimeline';
import { DashboardShell } from '@/components/layout/DashboardShell';
import {
  CategoryBadge,
  PriorityBadge,
  StatusBadge,
} from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { Select, Textarea } from '@/components/ui/FormControls';
import { Modal } from '@/components/ui/Modal';
import { ErrorState } from '@/components/ui/StateViews';
import { useCivicStore } from '@/hooks/useCivicStore';
import type { ComplaintAttachment, ComplaintStatus } from '@/types/complaint';
import { cn } from '@/utils/cn';
import {
  DEPARTMENTS,
  formatDateTime,
  STATUS_META,
} from '@/utils/formatters';

const WORKFLOW_STEPS: Array<{ key: ComplaintStatus; label: string }> = [
  { key: 'submitted', label: 'Submitted' },
  { key: 'in_review', label: 'In Review' },
  { key: 'in_progress', label: 'Crew Dispatched' },
  { key: 'resolved', label: 'Resolved' },
];

export function ComplaintDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    complaints,
    currentUser,
    toggleUpvote,
    addComment,
    updateComplaintStatus,
    assignDepartment,
  } = useCivicStore();

  const complaint = complaints.find((c) => c.id === id);

  const [commentText, setCommentText] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [activeAttachment, setActiveAttachment] =
    useState<ComplaintAttachment | null>(null);

  if (!complaint) {
    return (
      <DashboardShell
        portal={currentUser.role}
        title="Complaint Not Found"
        subtitle="Record lookup failed"
      >
        <ErrorState
          title="Complaint record unavailable"
          message={`We could not locate a civic complaint matching ID "${id ?? 'unknown'}". It may have been archived or the tracking link is invalid.`}
          onRetry={() => navigate('/my-complaints')}
        />
      </DashboardShell>
    );
  }

  const currentStep = STATUS_META[complaint.status].stepIndex;

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(complaint.id, commentText);
    setCommentText('');
  };

  return (
    <DashboardShell
      portal={currentUser.role}
      title={`${complaint.trackingCode} · ${complaint.title}`}
      subtitle={`${complaint.location.ward} · Updated ${formatDateTime(complaint.updatedAt)}`}
      actions={
        <Link
          to={currentUser.role === 'admin' ? '/admin/complaints' : '/my-complaints'}
        >
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to List
          </Button>
        </Link>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Status Stepper */}
          <Card>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={complaint.status} />
                  <PriorityBadge priority={complaint.priority} />
                  <CategoryBadge category={complaint.category} />
                </div>

                <button
                  type="button"
                  onClick={() => toggleUpvote(complaint.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer',
                    complaint.upvotedByCurrentUser
                      ? 'border-blue-200 bg-blue-50 text-[#2563EB]'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                  )}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  Endorse ({complaint.upvotes})
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-2">
                {WORKFLOW_STEPS.map((step, index) => {
                  const completed = index <= currentStep;
                  return (
                    <div key={step.key} className="space-y-1.5">
                      <div
                        className={cn(
                          'h-2 rounded-full transition-colors',
                          completed
                            ? complaint.status === 'resolved'
                              ? 'bg-[#16A34A]'
                              : 'bg-[#2563EB]'
                            : 'bg-slate-200',
                        )}
                      />
                      <p
                        className={cn(
                          'text-[11px] font-semibold',
                          completed ? 'text-slate-900' : 'text-slate-400',
                        )}
                      >
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Description & Visual Evidence Gallery */}
          <Card>
            <CardHeader>
              <CardTitle>Complaint Details &amp; Image Evidence</CardTitle>
              <CardDescription>
                Reported by {complaint.reporterName} on{' '}
                {formatDateTime(complaint.createdAt)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm leading-relaxed text-slate-700">
                {complaint.description}
              </p>

              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Image Preview ({complaint.attachments.length})
                </p>
                {complaint.attachments.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-200 bg-[#F8FAFC] px-4 py-4 text-xs text-slate-500">
                    No photo evidence was attached to this complaint.
                  </p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {complaint.attachments.map((att) => (
                      <button
                        key={att.id}
                        type="button"
                        onClick={() => setActiveAttachment(att)}
                        className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all hover:border-[#2563EB] hover:shadow-sm cursor-pointer"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-slate-900">
                          <img
                            src={att.previewUrl}
                            alt={att.name}
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                          />
                          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-[#172554]/85 px-2 py-1 text-[11px] font-medium text-white">
                            <Expand className="h-3 w-3" />
                            Inspect
                          </span>
                        </div>
                        <div className="px-3.5 py-2.5">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {att.name}
                          </p>
                          {att.caption && (
                            <p className="mt-0.5 truncate text-[11px] text-slate-500">
                              {att.caption}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Status Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Status Timeline</CardTitle>
              <CardDescription>
                Chronological triage log and crew resolution milestones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ComplaintTimeline events={complaint.timeline} />
            </CardContent>
          </Card>

          {/* Updates & Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#2563EB]" />
                Updates &amp; Notes ({complaint.comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {complaint.comments.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No follow-up notes yet. Post a message below for residents or dispatchers.
                </p>
              ) : (
                <div className="space-y-3">
                  {complaint.comments.map((comment) => (
                    <div
                      key={comment.id}
                      className={cn(
                        'rounded-xl border p-3.5',
                        comment.role === 'admin'
                          ? 'border-blue-200 bg-blue-50/40'
                          : 'border-slate-200 bg-[#F8FAFC]',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-900">
                          {comment.author}{' '}
                          {comment.role === 'admin' && (
                            <span className="ml-1 rounded bg-[#172554] px-1.5 py-0.5 text-[10px] text-white">
                              Official
                            </span>
                          )}
                        </span>
                        <span className="text-slate-400">
                          {formatDateTime(comment.timestamp)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-700">
                        {comment.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleCommentSubmit} className="space-y-3 pt-2">
                <Textarea
                  id="comment-box"
                  label="Post an update"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Share additional context, safety changes, or crew observations..."
                  className="min-h-[84px]"
                />
                <Button type="submit" variant="primary" size="sm">
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Post Note
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Metadata & Location */}
        <div className="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Location &amp; Dispatch Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {/* Mini Location Grid */}
              <div className="relative h-32 w-full overflow-hidden rounded-xl border border-slate-200 bg-[#172554]">
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                <div
                  style={{
                    left: `${complaint.location.mapX}%`,
                    top: `${complaint.location.mapY}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md ring-4 ring-blue-400/35">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>
                </div>
                <span className="absolute bottom-2 left-2.5 rounded bg-[#172554]/85 px-2 py-0.5 font-mono text-[10px] text-blue-100">
                  {complaint.location.coordinatesLabel}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="font-medium text-slate-900">
                    {complaint.location.address}
                  </p>
                  <p className="text-xs text-slate-500">
                    {complaint.location.ward}
                    {complaint.location.landmark
                      ? ` · Near ${complaint.location.landmark}`
                      : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="font-medium text-slate-900">
                    {complaint.assignedDepartment}
                  </p>
                  <p className="text-xs text-slate-500">Assigned Department</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <div>
                  <p className="font-medium text-slate-900">
                    {complaint.slaHoursRemaining > 0
                      ? `${complaint.slaHoursRemaining} hours remaining`
                      : 'SLA Closed'}
                  </p>
                  <p className="text-xs text-slate-500">Response SLA Target</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {currentUser.role === 'admin' && (
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle>Dispatcher Controls</CardTitle>
                <CardDescription>
                  Update status or reassign field ownership
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select
                  id="admin-dept"
                  label="Assigned Department"
                  value={complaint.assignedDepartment}
                  onChange={(e) => assignDepartment(complaint.id, e.target.value)}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </Select>

                <Select
                  id="admin-status"
                  label="Workflow Status"
                  value={complaint.status}
                  onChange={(e) => {
                    updateComplaintStatus(
                      complaint.id,
                      e.target.value as ComplaintStatus,
                      statusNote,
                    );
                    setStatusNote('');
                  }}
                >
                  {(Object.keys(STATUS_META) as ComplaintStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {STATUS_META[st].label}
                    </option>
                  ))}
                </Select>

                <Textarea
                  id="admin-note"
                  label="Optional transition note"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="Add note before switching status above..."
                  className="min-h-[72px]"
                />
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Attachment Preview */}
      <Modal
        open={activeAttachment !== null}
        onClose={() => setActiveAttachment(null)}
        title={activeAttachment?.name ?? 'Attachment Preview'}
        subtitle={activeAttachment?.caption}
      >
        {activeAttachment && (
          <img
            src={activeAttachment.previewUrl}
            alt={activeAttachment.name}
            className="max-h-[70vh] w-full rounded-xl object-contain bg-slate-950"
          />
        )}
      </Modal>
    </DashboardShell>
  );
}
