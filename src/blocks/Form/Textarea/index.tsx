import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Label } from '@/components/ui/label'
import { Textarea as TextAreaComponent } from '@/components/ui/textarea'
import React from 'react'
import { useFormContext } from 'react-hook-form'

import { Error } from '../Error'
import { Width } from '../Width'

export const Textarea: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
    rows?: number
  }
> = ({ name, defaultValue, errors, label, register, required, rows = 4, width }) => {
  const { watch } = useFormContext()
  const value = (watch(name) as string) || ''
  const maxLength = 500

  return (
    <Width width={width}>
      <Label htmlFor={name}>
        {label}

        {required && (
          <span className="required">
            * <span className="sr-only">(required)</span>
          </span>
        )}
      </Label>

      <TextAreaComponent
        defaultValue={defaultValue}
        id={name}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!errors[name]}
        {...register(name, {
          required: required ? 'Este campo é obrigatório' : false,
          maxLength: {
            value: maxLength,
            message: `Máximo de ${maxLength} caracteres`,
          },
        })}
      />

      <div className="mt-2 flex items-center justify-between gap-4">
        <div>{errors[name] && <Error name={name} />}</div>
        <p className={`ml-auto text-xs ${value.length >= maxLength ? 'text-red-600' : 'text-muted-foreground'}`}>
          {value.length}/{maxLength}
        </p>
      </div>
    </Width>
  )
}
