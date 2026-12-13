import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginFormData, loginSchema } from '@/schemas/login.schema';
import { login as loginUser } from '@/services/api/auth/login';
import { Card, CardContent } from '@/components/ui/card';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Link, useNavigate } from '@tanstack/react-router';
import { CircleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(loginSchema),
  });

  const navigate = useNavigate();

  const onFormSubmit = async (data: LoginFormData) => {
    const result = await loginUser(data);
    if (!result.success) {
      setError('root', { message: result.error });
    } else {
      await navigate({ to: '/profile' });
    }
  };

  return (
    <div className="flex flex-col mx-auto w-full max-w-md">
      <Card className="bg-secondary">
        <CardContent>
          <form id="login-user-form" onSubmit={handleSubmit(onFormSubmit)}>
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="register-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email ending with @stud.noroff.no"
                    type="email"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="register-password">Password</FieldLabel>
                  <Input
                    {...field}
                    id="register-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your password"
                    type="password"
                    autoComplete="new-password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {errors.root?.message && (
              <p
                role="alert"
                className="flex items-center gap-2 mt-4 text-destructive"
              >
                <CircleAlert className="size-4" aria-hidden="true" />
                {errors.root.message}
              </p>
            )}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="mt-6  w-full"
            >
              {isSubmitting ? 'Logging in' : 'Create account'}
            </Button>
          </form>
          <div className="flex items-center pt-2">
            <p className="pt-4">
              Dont have an account?{' '}
              <Link to="/register" className="text-primary underline">
                Create account
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
