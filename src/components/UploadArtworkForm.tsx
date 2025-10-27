import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().max(1000).optional(),
  category: z.enum(["painting", "crafts", "jewelry", "music"]),
  price: z.string().optional(),
  file: z.any(),
});

export const UploadArtworkForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "painting",
      price: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!profile?.user_id) {
      toast({
        title: "Error",
        description: "You must be logged in to upload artwork",
        variant: "destructive",
      });
      return;
    }

    const file = values.file?.[0];
    if (!file) {
      toast({
        title: "Error",
        description: "Please select a file to upload",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      // Determine bucket and file path based on category
      const isMusic = values.category === "music";
      const bucket = isMusic ? "music-files" : "artwork-images";
      const fileExt = file.name.split(".").pop();
      const fileName = `${profile.user_id}/${Date.now()}.${fileExt}`;

      // Upload file to storage
      const { error: uploadError, data: uploadData } = await supabase.storage
        .from(bucket)
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(fileName);

      // Insert artwork record
      const { error: insertError } = await supabase.from("artworks").insert({
        artist_id: profile.user_id,
        title: values.title,
        description: values.description || null,
        category: values.category,
        price: values.price ? parseFloat(values.price) : null,
        // image_url: isMusic ? null : publicUrl,
        // audio_url: isMusic ? publicUrl : null,
        image_url: isMusic ? coverPublicUrl : publicUrl,
        audio_url: isMusic ? publicUrl : null,

      });

      if (insertError) throw insertError;

      toast({
        title: "Success!",
        description: "Your artwork has been uploaded",
      });

      form.reset();
      onSuccess?.();
    } catch (error: any) {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const category = form.watch("category");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter artwork title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe your artwork" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="painting">Painting</SelectItem>
                  <SelectItem value="crafts">Crafts</SelectItem>
                  <SelectItem value="jewelry">Jewelry</SelectItem>
                  <SelectItem value="music">Music</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price (optional)</FormLabel>
              <FormControl>
                <Input type="number" step="0.01" placeholder="0.00" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="file"
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>
                {category === "music" ? "Music File" : "Image File"}
              </FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept={category === "music" ? "audio/*" : "image/*"}
                  onChange={(e) => onChange(e.target.files)}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={uploading} className="w-full">
          {uploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Upload Artwork
        </Button>
      </form>
    </Form>
  );
};
