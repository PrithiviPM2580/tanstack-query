import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { postsApi } from "../../services/posts/api";
import { postQueries } from "../../services/posts/queries";

const formSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Post title must be at least 5 characters.")
    .max(100, "Post title must be at most 100 characters."),
  body: z
    .string()
    .trim()
    .min(20, "Post content must be at least 20 characters.")
    .max(500, "Post content must be at most 500 characters."),
  tags: z
    .string()
    .trim()
    .max(120, "Tags must be at most 120 characters."),
  userId: z.number().int().positive("User ID must be a positive number."),
});

const CreatePost = () => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const form = useForm({
    defaultValues: {
      title: "",
      body: "",
      tags: "",
      userId: 1,
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: ({ value }) => {
      mutation.mutate({
        title: value.title.trim(),
        body: value.body.trim(),
        tags: value.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        userId: value.userId,
      });
    },
  });

  const mutation = useMutation({
    mutationFn: postsApi.createPost,
    onSuccess: (post) => {
      queryClient.setQueryData(postQueries.getAll().queryKey, (current) =>
        current
          ? {
              ...current,
              posts: [post, ...current.posts],
              total: current.total + 1,
            }
          : current,
      );
      form.reset();
      setSuccessMessage("Post created successfully.");
      setOpen(false);
    },
  });

  return (
    <div>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (nextOpen) {
            form.reset();
            mutation.reset();
            setSuccessMessage("");
          }
        }}
      >
        <DialogTrigger render={<Button>Create Post</Button>} />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a post</DialogTitle>
            <DialogDescription>
              Share something with the community.
            </DialogDescription>
          </DialogHeader>

          <form
            id="create-post-form"
            onSubmit={(event) => {
              event.preventDefault();
              void form.handleSubmit();
            }}
          >
            <FieldGroup>
              <form.Field
                name="title"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        placeholder="A clear, engaging title"
                        autoComplete="off"
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              <form.Field
                name="body"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Content</FieldLabel>
                      <Textarea
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        placeholder="What would you like to share?"
                        rows={5}
                        className="min-h-28 resize-y"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        {field.state.value.length}/500 characters
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              <form.Field
                name="tags"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Tags</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        placeholder="technology, ideas"
                        autoComplete="off"
                        aria-invalid={isInvalid}
                      />
                      <FieldDescription>
                        Separate tags with commas.
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              <form.Field
                name="userId"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>User ID</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        type="number"
                        min={1}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) =>
                          field.handleChange(Number(event.target.value))
                        }
                        aria-invalid={isInvalid}
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
            </FieldGroup>

            {mutation.isError && (
              <p className="mt-4 text-sm text-destructive" role="alert">
                Couldn’t create the post. {mutation.error.message}
              </p>
            )}
          </form>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={mutation.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="create-post-form"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Creating..." : "Create post"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {successMessage && (
        <p className="mt-2 text-sm text-muted-foreground" role="status">
          {successMessage}
        </p>
      )}
    </div>
  );
};

export default CreatePost;
