import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginFormData, loginSchema } from '@/schemas/login.schema';
import { login as loginUser } from '@/services/api/auth/login';
import { Card, CardContent } from '@/components/ui/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Link, useNavigate } from '@tanstack/react-router';
import { CircleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/auth/useAuth';
import { toast } from 'sonner';
import { APIError } from '@/services/api/apiError.ts';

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

  const { login } = useAuth();

  const navigate = useNavigate();

  const onFormSubmit = async (data: LoginFormData) => {
    try {
      const result = await loginUser(data);
      login(result);
      toast.success('Successfully logged in 🎉');
      await navigate({ to: '/profile' });
    } catch (error) {
      if (error instanceof APIError) {
        setError('root', { message: error.message });
      } else {
        setError('root', {
          message: 'Something went wrong. Please try again.',
        });
      }
    }
  };

  return (
    <div className="flex flex-col mx-auto w-full max-w-md">
      <Card className="bg-secondary">
        <CardContent>
          <form onSubmit={handleSubmit(onFormSubmit)}>
            <FieldGroup>
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="login-email">Email</FieldLabel>
                    <Input
                      {...field}
                      id="login-email"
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
                    <FieldLabel htmlFor="login-password">Password</FieldLabel>
                    <Input
                      {...field}
                      id="login-password"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your password"
                      type="password"
                      autoComplete="current-password"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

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
              {isSubmitting ? 'Signing in' : 'Sign in'}
            </Button>
          </form>
          <div className="flex items-center">
            <p className="pt-4">
              Don’t have an account?{' '}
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
