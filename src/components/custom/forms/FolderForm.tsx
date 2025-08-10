import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FolderSchema } from "@/schema/folder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFolder } from "@/contexts/FolderContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { IconName, IconPicker } from "@/components/ui/icon-picker";

export function FolderForm() {
  const { addFolder, loading, error } = useFolder();
  const { userId } = useAuth();

  const form = useForm({
    resolver: zodResolver(FolderSchema.omit({ id: true, user_id: true })),
    defaultValues: {
      name: "",
      icon_name: "",
    },
  });

  async function handleAddFolder(data: { name: string; icon_name: string }) {
    if (!userId) {
      toast.error("User not authenticated.");
      return;
    }
    try {
      await addFolder(data.name, data.icon_name, userId);
      toast.success("Folder added!");
      form.reset();
    } catch (e: any) {
      toast.error("Failed to add folder: " + (e.message || "Unknown error"));
    }
  }

  return (
    <div className="bg-background flex flex-col items-center justify-center gap-6 p-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleAddFolder)}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-3">
                  <FormField
                    name="name"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Folder Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter folder name"
                            {...field}
                            disabled={loading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid gap-3">
                  <FormField
                    name="icon_name"
                    control={form.control}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Icon</FormLabel>
                        <FormControl>
                          <IconPicker
                            searchPlaceholder="Search icon"
                            triggerPlaceholder={
                              field.value ? field.value : "Pick an icon"
                            }
                            modal={true}
                            value={field.value as IconName}
                            onValueChange={field.onChange}
                            disabled={loading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {error && <div className="text-red-500 text-sm">{error}</div>}
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Adding..." : "Add Folder"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
