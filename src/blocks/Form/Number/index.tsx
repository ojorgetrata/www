import type { TextField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl, FieldValues, UseFormRegister } from 'react-hook-form'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'
export const Number: React.FC<
  TextField & {
    errors: Partial<FieldErrorsImpl>
    register: UseFormRegister<FieldValues>
  }
> = ({ name, defaultValue, errors, label, register, required, width }) => {
  const isPhone = /phone|tel|telefone|telemovel|telemóvel/i.test(`${name} ${label || ''}`)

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
      <Input
        aria-invalid={!!errors[name]}
        defaultValue={defaultValue}
        id={name}
        type={isPhone ? 'tel' : 'number'}
        inputMode={isPhone ? 'tel' : 'numeric'}
        placeholder={isPhone ? '+351 912 345 678' : undefined}
        {...register(name, {
          required: required ? 'Este campo é obrigatório' : false,
          ...(isPhone
            ? {
                pattern: {
                  value: /^\+?[0-9\s().-]{9,20}$/,
                  message: 'Introduza um número de telefone válido',
                },
              }
            : {}),
        })}
      />
      {errors[name] && <Error name={name} />}
    </Width>
  )
}
