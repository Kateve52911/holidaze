import { type VenueFormData, venueSchema } from '@/schemas/venue.schema';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent } from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from '@/components/ui/input-group';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash } from 'lucide-react';
import { amenities } from '@/components/venues/amenities';

interface VenueFormProps {
  defaultValues: VenueFormData;
  onSubmit: (data: VenueFormData) => void;
  isSubmitting: boolean;
  submitLabel: string;
}

export default function VenueForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel,
}: VenueFormProps) {
  const { control, handleSubmit } = useForm<VenueFormData>({
    defaultValues,
    resolver: zodResolver(venueSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'media',
  });

  return (
    <div className="flex flex-col mx-auto w-full max-w-md">
      <Card className="bg-secondary">
        <CardContent>
          <p className="text-sm my-2">Fields marked * are required</p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="venue-name" className="text-base">
                      Venue title *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="venue-name"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter a name for your new venue"
                      type="text"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="venue-description"
                      className="text-base"
                    >
                      Venue description *
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="venue-description"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter a description of your new venue"
                      />
                    </InputGroup>
                    <FieldDescription>
                      Writing a proper description helps your guest visualise
                      their stay at your venue.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <FieldSet className="flex flex-col gap-2">
                <FieldLegend className="text-xl! text-primary font-heading font-semibold leading-tight">
                  Venue image *
                </FieldLegend>
                <FieldDescription>
                  Each venue must have minimum one image. It will help your
                  venue be booked!
                </FieldDescription>
                <ul className="flex flex-col">
                  {fields.map((image, index) => (
                    <li key={image.id} className="flex flex-col gap-2 pt-2">
                      <Controller
                        name={`media.${index}.url`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor={`venue-media-${index}-url`}
                              className="text-base"
                            >
                              Image URL
                            </FieldLabel>
                            <Input
                              {...field}
                              id={`venue-media-${index}-url`}
                              aria-invalid={fieldState.invalid}
                            />
                            <FieldDescription>
                              Must be a valid URL.
                            </FieldDescription>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                      <Controller
                        name={`media.${index}.alt`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor={`venue-media-${index}-alt`}
                              className="text-base"
                            >
                              Image description (alt text)
                            </FieldLabel>
                            <Input
                              {...field}
                              id={`venue-media-${index}-alt`}
                              aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                      {fields.length > 1 && (
                        <Button
                          type="button"
                          variant="secondary"
                          className="self-start text-destructive"
                          aria-label={`Remove image ${index + 1}`}
                          onClick={() => remove(index)}
                        >
                          <Trash aria-hidden="true" />
                          Remove image
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="secondary"
                  className="self-start"
                  onClick={() => append({ url: '', alt: '' })}
                >
                  <Plus aria-hidden="true" />
                  Add image
                </Button>
              </FieldSet>
              <Controller
                name="maxGuests"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor="venue-max-guests"
                      className="text-base"
                    >
                      Max guests *
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        value={Number.isNaN(field.value) ? '' : field.value}
                        onChange={(event) =>
                          field.onChange(event.target.valueAsNumber)
                        }
                        id="venue-max-guests"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the max amount of guests your venue allows"
                        type="number"
                        inputMode="numeric"
                        step={1}
                        min={1}
                        max={100}
                      />
                      <InputGroupAddon align="inline-end">max</InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="price"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="venue-price" className="text-base">
                      Price per night (NOK) *
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        value={Number.isNaN(field.value) ? '' : field.value}
                        onChange={(event) =>
                          field.onChange(event.target.valueAsNumber)
                        }
                        id="venue-price"
                        aria-invalid={fieldState.invalid}
                        placeholder="1"
                        type="number"
                        inputMode="numeric"
                        step={1}
                        min={1}
                      />
                      <InputGroupAddon align="inline-end">kr</InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <FieldSet className="flex flex-col gap-2">
                <FieldLegend className="text-xl! text-primary font-heading font-semibold leading-tight">
                  What's included
                </FieldLegend>
                <ul className="flex flex-col gap-2">
                  {amenities.map((amenity) => (
                    <li key={amenity.key}>
                      <Controller
                        name={`meta.${amenity.key}`}
                        control={control}
                        render={({ field }) => (
                          <Field orientation="horizontal">
                            <Checkbox
                              id={`venue-meta-${amenity.key}`}
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                            <FieldLabel htmlFor={`venue-meta-${amenity.key}`}>
                              {amenity.label}
                            </FieldLabel>
                          </Field>
                        )}
                      />
                    </li>
                  ))}
                </ul>
              </FieldSet>
              <FieldSet className="flex flex-col gap-2">
                <FieldLabel className="text-xl! text-primary font-heading font-semibold leading-tight">
                  Location
                </FieldLabel>
                <Controller
                  name="location.address"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="venue-address" className="text-base">
                        Address
                      </FieldLabel>
                      <Input
                        {...field}
                        id="venue-address"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the address for your venue"
                        type="text"
                        autoComplete="street-address"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="location.city"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="venue-city" className="text-base">
                        City
                      </FieldLabel>
                      <Input
                        {...field}
                        id="venue-city"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the city where your venue is located"
                        type="text"
                        autoComplete="address-level2"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="location.zip"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="venue-zip-code"
                        className="text-base"
                      >
                        Zip Code
                      </FieldLabel>
                      <Input
                        {...field}
                        id="venue-zip-code"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the zip code of the city where your venue is located"
                        type="text"
                        autoComplete="postal-code"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="location.country"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="venue-country" className="text-base">
                        Country
                      </FieldLabel>
                      <Input
                        {...field}
                        id="venue-country"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the country where your venue is located"
                        type="text"
                        autoComplete="country-name"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="location.continent"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="venue-continent"
                        className="text-base"
                      >
                        Continent
                      </FieldLabel>
                      <Input
                        {...field}
                        id="venue-continent"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter the continent where your venue is located"
                        type="text"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldSet>
            </FieldGroup>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-6"
            >
              {submitLabel}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
