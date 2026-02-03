"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { IconCheck, IconLoader2 } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
})

type WaitlistFormData = z.infer<typeof waitlistSchema>

interface WaitlistFormProps {
  className?: string
  buttonText?: string
}

export function WaitlistForm({ className, buttonText = "Join the Waitlist" }: WaitlistFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
  })

  const onSubmit = async (data: WaitlistFormData) => {
    setIsSubmitting(true)

    try {
      // Submit to Formspree
      const response = await fetch("https://formspree.io/f/xpwzqkqz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          _subject: "New Creatorly Waitlist Signup",
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className={`flex items-center gap-3 p-4 rounded-lg bg-gradient-primary-subtle border border-primary/30 ${className}`}>
        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
          <IconCheck size={18} className="text-primary-foreground" />
        </div>
        <div>
          <p className="font-medium text-foreground">You&apos;re on the list!</p>
          <p className="text-sm text-muted-foreground">We&apos;ll notify you when we launch.</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={className}>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            type="email"
            placeholder="Enter your work email"
            {...register("email")}
            className={errors.email ? "border-red-500 focus:ring-red-500/50" : ""}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>
        <Button type="submit" variant="gradient" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <IconLoader2 size={18} className="animate-spin" />
              Joining...
            </>
          ) : (
            buttonText
          )}
        </Button>
      </div>
    </form>
  )
}
