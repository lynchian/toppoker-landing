"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { Controller, FormProvider, useFormContext } from "react-hook-form"
import { FormFieldProvider, FormFieldContext } from "./form-field-provider" // Assuming FormFieldProvider and FormFieldContext are declared here

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"

const Form = FormProvider

const FormField = ({ ...props }) => {
  return (
    <Controller
      {...props}
      render={({ field, fieldState, formState }) => {
        return (
          <FormFieldProvider value={{ field, fieldState, formState }}>
            {props.render({ field, fieldState, formState })}
          </FormFieldProvider>
        )
      }}
    />
  )
}

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()

  const hasError = !!fieldContext?.fieldState.error
  const id = itemContext?.id

  return {
    id,
    name: fieldContext?.field.name,
    formItemContext: itemContext,
    formFieldContext: fieldContext,
    ...getFieldState(fieldContext?.field.name, formState),
    hasError,
  }
}

const FormItemContext = React.createContext({})

const FormItem = React.forwardRef(({ className, ...props }, ref) => {
  const id = React.useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  )
})
FormItem.displayName = "FormItem"

const FormLabel = React.forwardRef(({ className, ...props }, ref) => {
  const { error, id } = useFormField()

  return <Label ref={ref} className={cn(error && "text-destructive", className)} htmlFor={id} {...props} />
})
FormLabel.displayName = "FormLabel"

const FormControl = React.forwardRef(({ ...props }, ref) => {
  const { error, id, name } = useFormField()

  return <Slot ref={ref} id={id} name={name} aria-invalid={!!error} {...props} />
})
FormControl.displayName = "FormControl"

const FormDescription = React.forwardRef(({ className, ...props }, ref) => {
  const { formItemContext } = useFormField()
  const id = `${formItemContext?.id}-form-item-description`

  return <p ref={ref} id={id} className={cn("text-[0.8rem] text-muted-foreground", className)} {...props} />
})
FormDescription.displayName = "FormDescription"

const FormMessage = React.forwardRef(({ className, children, ...props }, ref) => {
  const { error, formItemContext } = useFormField()
  const body = error ? String(error?.message) : children
  const id = `${formItemContext?.id}-form-item-message`

  if (!body) {
    return null
  }

  return (
    <p ref={ref} id={id} className={cn("text-[0.8rem] font-medium text-destructive", className)} {...props}>
      {body}
    </p>
  )
})
FormMessage.displayName = "FormMessage"

export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField }
