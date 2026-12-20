'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { fields } from './fields'
import { getClientSideURL } from '@/utilities/getURL'

export type FormBlockType = {
  blockName?: string
  blockType?: 'formBlock'
  enableIntro: boolean
  form: FormType
  introContent?: DefaultTypedEditorState
}

export const FormBlock: React.FC<
  {
    id?: string
  } & FormBlockType
> = (props) => {
  const {
    enableIntro,
    form: formFromProps,
    form: { id: formID, confirmationMessage, confirmationType, redirect, submitButtonLabel } = {},
    introContent,
  } = props

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
    mode: 'onChange',
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && hasSubmitted && confirmationType === 'message') {
      const timeout = setTimeout(() => {
        router.push('/');
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [isLoading, hasSubmitted, confirmationType, router]);


  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setError(undefined)

        const dataToSend = Object.entries(data).map(([name, value]) => ({
          field: name,
          value,
        }))

        // delay loading indicator by 1s
        loadingTimerID = setTimeout(() => {
          setIsLoading(true)
        }, 1000)

        try {
          const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
          })

          const res = await req.json()

          clearTimeout(loadingTimerID)

          if (req.status >= 400) {
            setIsLoading(false)

            setError({
              message: res.errors?.[0]?.message || 'Internal Server Error',
              status: res.status,
            })

            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (err) {
          console.warn(err)
          setIsLoading(false)
          setError({
            message: 'Something went wrong.',
          })
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType],
  )

  return (
    <div className="container my-16 lg:my-24">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 items-stretch">
        <div className="lg:pt-2">
          {enableIntro && introContent && !hasSubmitted ? (
            <RichText
              className="[&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-tight md:[&_h2]:text-5xl [&_h2]:leading-[1.05] [&_p]:mt-4 [&_p]:max-w-xl [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground md:[&_p]:text-lg"
              data={introContent}
              enableGutter={false}
            />
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Contacto</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Vamos falar sobre o seu próximo passo</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Envie a sua mensagem e responderemos com clareza e rapidez.
              </p>
            </div>
          )}

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-muted/35 p-5">
              <p className="text-3xl font-bold tracking-tight text-foreground">24h</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Tempo médio de resposta para novos pedidos.</p>
            </div>
            <div className="rounded-2xl bg-muted/35 p-5">
              <p className="text-3xl font-bold tracking-tight text-foreground">100%</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Acompanhamento personalizado em cada contacto.</p>
            </div>
            <div className="rounded-2xl bg-muted/35 p-5 sm:col-span-2">
              <p className="text-sm font-semibold text-foreground">O que pode pedir</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Avaliação de imóvel', 'Simulação de financiamento', 'Agendar visita', 'Esclarecer dúvidas'].map((item) => (
                  <span key={item} className="rounded-full bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="h-full rounded-[2rem] bg-muted/25 p-6 md:p-8">
          <FormProvider {...formMethods}>
            {!isLoading && hasSubmitted && confirmationType === 'message' && (
              <div className="flex min-h-[20rem] h-full w-full flex-col items-center justify-center space-y-4 text-center">
                <div className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                  Mensagem enviada
                </div>
                <RichText data={confirmationMessage} enableGutter={false} />
                <Button
                  type="button"
                  variant="default"
                  onClick={() => {
                    reset()
                    setHasSubmitted(false)
                    setError(undefined)
                  }}
                >
                  OK
                </Button>
              </div>
            )}

            {isLoading && !hasSubmitted && confirmationType !== 'message' && (
              <div className="mb-4 text-sm text-muted-foreground">A enviar...</div>
            )}

            {error && (
              <div className="mb-6 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                {`${error.status || '500'}: ${error.message || ''}`}
              </div>
            )}

            {!hasSubmitted && (
              <form id={formID} onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-5 md:grid-cols-2">
                  {formFromProps &&
                    formFromProps.fields &&
                    formFromProps.fields?.map((field, index) => {
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      const Field: React.FC<any> = fields?.[field.blockType as keyof typeof fields]
                      if (Field) {
                        const width = (field as any).width
                        const isFull = !width || width === 100
                        return (
                          <div className={isFull ? 'md:col-span-2' : 'md:col-span-1'} key={index}>
                            <Field
                              form={formFromProps}
                              {...field}
                              {...formMethods}
                              control={control}
                              errors={errors}
                              register={register}
                            />
                          </div>
                        )
                      }
                      return null
                    })}
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <Button form={formID} type="submit" variant="default" size="lg" className="min-w-40">
                    {submitButtonLabel}
                  </Button>
                  {isLoading && !hasSubmitted && (
                    <div role="status" aria-label="A enviar" className="text-sm text-muted-foreground">
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground/30 border-t-primary" />
                    </div>
                  )}
                </div>
              </form>
            )}
          </FormProvider>
        </div>
      </div>
    </div>
  )
}
