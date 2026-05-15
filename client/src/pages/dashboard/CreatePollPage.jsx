import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useMemo } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2, Rocket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Toggle } from "../../components/ui/Toggle";
import { createPoll } from "../../features/poll-creator/services/poll.api";
import { unwrapCreatedPoll } from "../../lib/apiNormalize";
import { getApiErrorMessage } from "../../lib/apiError";
import { createPollFormSchema } from "../../../shared/schemas";

export const CreatePollPage = () => {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createPollFormSchema),
    defaultValues: {
      title: "",
      description: "",
      questions: [
  {
    text: "",
    isMandatory: false,
    options: [
      {
        text: "",
        uid: crypto.randomUUID(),
      },
      {
        text: "",
        uid: crypto.randomUUID(),
      },
      {
        text: "",
        uid: crypto.randomUUID(),
      },
    ],
  },
],
      settings: {
        isAnonymous: false,
        requireAuth: true,
        expiresAt: "",
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

 const QuestionOptions = ({ qIndex }) => {
  const {
    fields: opts,
    append: appendOpt,
    remove: removeOpt,
  } = useFieldArray({
    control,
    name: `questions.${qIndex}.options`,
  });

  return (
    <div className="space-y-4 pl-4 border-l border-white/5">
      <p className="text-[9px] uppercase tracking-widest text-white/20 font-bold">
        Response Vectors
      </p>

      {opts.map((field, oIndex) => (
        <div key={field.id} className="flex gap-4 items-center">
          <Input
            placeholder={`Option ${oIndex + 1}`}
            {...register(
              `questions.${qIndex}.options.${oIndex}.text`
            )}
            error={
              errors.questions?.[qIndex]?.options?.[oIndex]?.text
                ?.message
            }
          />

          <button
            type="button"
            onClick={() => {
              if (opts.length <= 3) {
                return toast.error(
                  "Minimum 3 options required"
                );
              }

              removeOpt(oIndex);
            }}
            className={`text-white/30 hover:text-white ${
              opts.length <= 3
                ? "opacity-40 cursor-not-allowed"
                : ""
            }`}
            disabled={opts.length <= 3}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <div className="flex">
        <Button
          type="button"
          variant="ghost"
          className="h-8 text-[9px]"
          onClick={() => {
            appendOpt({
              text: "",
              uid: crypto.randomUUID(),
            });
          }}
        >
          <Plus size={12} className="mr-2" />
          Add Option
        </Button>
      </div>
    </div>
  );
};

  const minExpiry = useMemo(() => {
    const soon = new Date(Date.now() + 60 * 1000);
    return soon.toISOString().slice(0, 16);
  }, []);

  const onSubmit = async (data) => {
    try {
      const expiresAt = data.settings.expiresAt
        ? new Date(data.settings.expiresAt).toISOString()
        : data.settings.expiresAt;

      const payload = {
        title: data.title,
        description: data.description || undefined,
        questions: data.questions.map((question) => ({
          ...question,
         options: question.options.map((option) => ({
  text: option.text.trim(),
  uid: option.uid,
})),
        })),
        settings: {
          ...data.settings,
          expiresAt,
        },
      };

      const raw = await createPoll(payload);
      const created = unwrapCreatedPoll(raw);
      const id = created?._id ?? created?.id;

      if (!id) {
        toast.error("Poll created but response was unexpected.");
        return;
      }

      toast.success("Pulse deployed");
      navigate(`/polls/${id}/analytics`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Could not create poll."));
    }
  };

  return (
    <div className="relative mx-auto max-w-4xl space-y-12 p-8 lg:p-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 35% at 0% 0%, rgba(255,255,255,0.05), transparent 50%)",
        }}
      />
      <header className="relative space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/30">
          Create
        </p>
        <h1 className="text-4xl font-black uppercase tracking-tighter italic text-white md:text-5xl">
          New pulse
        </h1>
        <p className="text-xs uppercase tracking-[0.25em] text-white/35">
          Questions, options, and visibility settings
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-16">
        
        <section className="space-y-8">
          <Input
            label="Pulse Title"
            placeholder="e.g., Q3 Strategy Alignment"
            {...register("title")}
            error={errors.title?.message}
          />
          <Input
            label="Description"
            placeholder="Describe the purpose of this poll"
            {...register("description")}
            error={errors.description?.message}
          />
          <Card className="flex items-center justify-between rounded-3xl p-6">
            <Toggle
              label="Anonymous Ingestion"
              description="Do not collect operative identities"
              enabled={watch("settings.isAnonymous")}
              onChange={(val) => setValue("settings.isAnonymous", val)}
            />
          </Card>
          <Card className="flex items-center justify-between rounded-3xl p-6">
            <Toggle
              label="Require Authentication"
              description="Limit voting to authenticated users"
              enabled={watch("settings.requireAuth")}
              onChange={(val) => setValue("settings.requireAuth", val)}
            />
          </Card>
          <Input
            label="Expires At"
            type="datetime-local"
            {...register("settings.expiresAt")}
            min={minExpiry}
            error={errors.settings?.expiresAt?.message}
          />
        </section>

        
        <section className="space-y-12">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <h2 className="text-xs uppercase tracking-[0.3em] font-black text-white/40">
              Question Manifest
            </h2>
            <Button
              type="button"
              variant="ghost"
              className="h-8 text-[9px]"
              onClick={() => append({
  text: "",
  isMandatory: false,
  options: [
    {
      text: "",
      uid: crypto.randomUUID(),
    },
    {
      text: "",
      uid: crypto.randomUUID(),
    },
    {
      text: "",
      uid: crypto.randomUUID(),
    },
  ],
})}
            >
              <Plus size={12} className="mr-2" /> Add Question
            </Button>
          </div>

          <LayoutGroup>
            <AnimatePresence mode="popLayout">
              {fields.map((field, qIndex) => (
                <motion.div
                  key={field.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                >
                  <Card className="relative space-y-8 rounded-3xl p-8 group">
                    <button
                      type="button"
                      onClick={() => remove(qIndex)}
                      className="absolute top-6 right-6 text-white/10 hover:text-white transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                      <div className="md:col-span-3">
                        <Input
                          label={`Question ${qIndex + 1}`}
                          placeholder="State your inquiry..."
                          {...register(`questions.${qIndex}.text`)}
                          error={errors.questions?.[qIndex]?.text?.message}
                        />
                      </div>
                      <div className="flex items-end">
                        <Toggle
                          label="Mandatory"
                          enabled={watch(`questions.${qIndex}.isMandatory`)}
                          onChange={(val) =>
                            setValue(`questions.${qIndex}.isMandatory`, val)
                          }
                        />
                      </div>
                    </div>

                    
                    <QuestionOptions qIndex={qIndex} />
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </LayoutGroup>
        </section>

        
        <footer className="flex justify-end border-t border-white/[0.06] pt-12">
          <Button
            type="submit"
            className="h-14 rounded-2xl px-12 text-sm"
            isLoading={isSubmitting}
          >
            <Rocket size={18} className="mr-3" />
            Deploy Pulse
          </Button>
        </footer>
      </form>
    </div>
  );
};
