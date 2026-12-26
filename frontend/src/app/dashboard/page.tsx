
"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Upload,
  MessageSquareText,
  Sparkles,
  LogOut,
  Trash2,
  FolderOpen,
  Loader2,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

import {
  ProductShell,
  Card,
  Button,
  Badge,
  SectionHeading,
} from "@/components/documind/ui";

type DocumentRecord = {
  id: string;
  file_name: string;
  file_path: string;
  status: string;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [processingId, setProcessingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadDocuments = async (id: string) => {
    const { data, error } = await supabase
      .from("documents")
      .select("id, file_name, file_path, status, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      return;
    }

    setDocuments(data ?? []);
  };

  useEffect(() => {
    const checkUser = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setEmail(data.user.email ?? "");
      setUserId(data.user.id);

      await loadDocuments(data.user.id);
      setLoading(false);
    };

    checkUser();
  }, [router]);

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";

    if (!file) return;

    setError("");
    setMessage("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please select a PDF file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be 10 MB or less.");
      return;
    }

    setUploading(true);

    try {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        router.replace("/login");
        return;
      }

      const currentUser = authData.user;
      const filePath = `${currentUser.id}/${crypto.randomUUID()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("documents")
        .upload(filePath, file, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { error: insertError } = await supabase
        .from("documents")
        .insert({
          user_id: currentUser.id,
          file_name: file.name,
          file_path: filePath,
          status: "uploaded",
        });

      if (insertError) {
        await supabase.storage.from("documents").remove([filePath]);
        throw insertError;
      }

      await loadDocuments(currentUser.id);
      setMessage("Your PDF was uploaded successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "PDF upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleProcess = async (document: DocumentRecord) => {
    setError("");
    setMessage("");
    setProcessingId(document.id);

    try {
      const { data, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError || !data.session) {
        router.replace("/login");
        return;
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("Backend API URL is not configured.");
      }

      const response = await fetch(
        `${apiUrl}/documents/${document.id}/process`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${data.session.access_token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "PDF processing failed."
        );
      }

      setMessage(
        `PDF processed successfully! ${result.total_chunks} text chunks created.`
      );

      await loadDocuments(userId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not process PDF."
      );
    } finally {
      setProcessingId("");
    }
  };

  const handleDelete = async (document: DocumentRecord) => {
    const confirmed = window.confirm(
      `Delete "${document.file_name}"?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");
    setDeletingId(document.id);

    try {
      const { error: deleteError } = await supabase
        .from("documents")
        .delete()
        .eq("id", document.id)
        .eq("user_id", userId);

      if (deleteError) throw deleteError;

      const { error: storageError } = await supabase.storage
        .from("documents")
        .remove([document.file_path]);

      setDocuments((current) =>
        current.filter((item) => item.id !== document.id)
      );

      if (storageError) {
        setError(
          "Document record deleted, but its stored file could not be removed. It may need cleanup."
        );
      } else {
        setMessage("Document deleted successfully.");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete document."
      );
    } finally {
      setDeletingId("");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-dm-cream">
        <p className="font-display font-bold">
          Loading your study zone...
        </p>
      </div>
    );
  }

  return (
    <ProductShell active="documents">
      <div className="space-y-10">

        <section className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <Badge color="mint">
              <Sparkles size={13} /> YOUR PERSONAL STUDY ZONE
            </Badge>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-6xl">
              Hey, legend!
            </h1>

            <p className="mt-3 text-sm text-dm-muted sm:text-base">
              Ready to turn those lengthy PDFs into instant answers?
            </p>

            <p className="mt-2 text-xs text-dm-muted">{email}</p>
          </div>

          <Button variant="paper" onClick={handleLogout}>
            <LogOut size={17} />
            Log out
          </Button>
        </section>

        {error && (
          <div
            role="alert"
            className="border-2 border-red-500 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {message && (
          <div
            role="status"
            className="border-2 border-dm-ink bg-dm-mint p-4 text-sm"
          >
            {message}
          </div>
        )}

        <Card className="bg-dm-yellow p-6 sm:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <Badge color="pink">LET'S GET STARTED</Badge>

              <h2 className="mt-5 max-w-xl font-display text-3xl font-bold leading-tight sm:text-5xl">
                Your PDFs have a lot to say.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7">
                Upload your study material and let DocuMind help you
                understand it, find answers and save time.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={handleUpload}
              />

              <Button
                className="mt-6"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
              >
                {uploading ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Upload size={17} />
                )}
                {uploading ? "Uploading..." : "Upload PDF"}
              </Button>

              <p className="mt-3 text-xs">
                PDF only · Maximum file size: 10 MB
              </p>
            </div>

            <div className="mx-auto grid size-36 place-items-center border-[3px] border-dm-ink bg-dm-pink shadow-[6px_6px_0_var(--dm-shadow)] sm:size-44">
              <FileText size={76} strokeWidth={1.5} />
            </div>
          </div>
        </Card>

        <section>
          <SectionHeading
            eyebrow="YOUR LIBRARY"
            title="Your documents"
            description="All your uploaded study material, together in one place."
          />

          <div className="mt-6">
            {documents.length === 0 ? (
              <Card className="border-dashed bg-dm-paper p-8 text-center sm:p-12">
                <div className="mx-auto grid size-16 place-items-center border-[3px] border-dm-ink bg-dm-mint">
                  <FolderOpen size={30} />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold">
                  Your library is waiting
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-dm-muted">
                  Upload your first PDF to see it here.
                </p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {documents.map((document) => (
                  <Card
                    key={document.id}
                    className="flex flex-wrap items-center justify-between gap-4 bg-dm-paper p-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="grid size-12 shrink-0 place-items-center border-[3px] border-dm-ink bg-dm-pink">
                        <FileText size={23} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-display font-bold">
                          {document.file_name}
                        </p>

                        <p className="mt-1 text-xs text-dm-muted">
                          Uploaded{" "}
                          {new Date(document.created_at).toLocaleDateString()}
                        </p>

                        <Badge color="mint">{document.status}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="mint"
                        disabled={
                          processingId === document.id ||
                          deletingId === document.id
                        }
                        onClick={() => handleProcess(document)}
                      >
                        {processingId === document.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Sparkles size={16} />
                        )}

                        {processingId === document.id
                          ? "Processing..."
                          : document.status === "processed"
                            ? "Reprocess"
                            : "Process PDF"}
                      </Button>

                      <Button
                        variant="paper"
                        disabled={
                          deletingId === document.id ||
                          processingId === document.id
                        }
                        onClick={() => handleDelete(document)}
                      >
                        {deletingId === document.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                        Delete
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="usage">
          <SectionHeading
            eyebrow="YOUR ACTIVITY"
            title="Usage overview"
            description="Keep track of your DocuMind activity."
          />

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Card className="bg-dm-blue p-6">
              <FileText size={27} />

              <p className="mt-5 text-sm font-bold">
                Documents uploaded
              </p>

              <p className="mt-2 font-display text-4xl font-bold">
                {documents.length}
              </p>
            </Card>

            <Card className="bg-dm-mint p-6">
              <MessageSquareText size={27} />

              <p className="mt-5 text-sm font-bold">
                Daily questions
              </p>

              <p className="mt-2 font-display text-4xl font-bold">
                0 / 20
              </p>

              <p className="mt-2 text-xs text-dm-muted">
                AI question tracking will be connected next.
              </p>
            </Card>
          </div>
        </section>

      </div>
    </ProductShell>
  );
}
