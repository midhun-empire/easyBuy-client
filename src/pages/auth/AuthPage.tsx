
import { useState } from 'react';
import { toast } from "sonner";

import {
    Link,
    useNavigate,
    useSearchParams
} from 'react-router-dom';

import { useForm } from 'react-hook-form';

import { z } from 'zod';

import { zodResolver } from '@hookform/resolvers/zod';

import axios from 'axios';

import Navbar from '../../components/navigation/Navbar';

import { authApi } from '../../features/auth/authApi';

import { useAppDispatch } from '../../app/store/hooks';

import { setCredentials } from '../../features/auth/store/authSlice';


// Validation schemas

const email = z.string()
    .email('Enter a valid email');


const password = z.string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'Include an uppercase letter')
    .regex(/[a-z]/, 'Include a lowercase letter')
    .regex(/\d/, 'Include a number')
    .regex(/[^\w\s]/, 'Include a special character')
    .refine(
        v => new TextEncoder().encode(v).length <= 72,
        'Password is too long'
    );


const otp = z.string()
    .regex(/^\d{6}$/, 'Enter the six-digit OTP');


// Form schemas

const schemas: Record<string, z.ZodTypeAny> = {

    login: z.object({

        email,

        password: z.string()
            .min(1, 'Password is required')

    }),

    register: z.object({

        name: z.string().trim().min(2),

        email,

        phone: z.string().regex(
            /^\+?[1-9]\d{9,14}$/,
            'Enter a valid phone number'
        ),

        password,

        confirmPassword: z.string()

    }).refine(
        v => v.password === v.confirmPassword,
        {
            path: ['confirmPassword'],
            message: 'Passwords do not match'
        }
    ),

    'verify-otp': z.object({

        email,
        otp

    }),

    'forgot-password': z.object({

        email

    }),

    'reset-password': z.object({

        email,

        otp,

        newPassword: password,

        confirmPassword: z.string()

    }).refine(
        v => v.newPassword === v.confirmPassword,
        {
            path: ['confirmPassword'],
            message: 'Passwords do not match'
        }
    )

};


// Page titles

const titles: Record<string, string> = {

    login: 'Welcome back',

    register: 'Create your account',

    'verify-otp': 'Verify your email',

    'forgot-password': 'Forgot password?',

    'reset-password': 'Reset your password'

};


// Form fields

const fields: Record<string, string[]> = {

    login: [
        'email',
        'password'
    ],

    register: [
        'name',
        'email',
        'phone',
        'password',
        'confirmPassword'
    ],

    'verify-otp': [
        'email',
        'otp'
    ],

    'forgot-password': [
        'email'
    ],

    'reset-password': [
        'email',
        'otp',
        'newPassword',
        'confirmPassword'
    ]

};


// Field labels

const labels: Record<string, string> = {

    name: 'Full name',

    email: 'Email address',

    phone: 'Phone number',

    password: 'Password',

    confirmPassword: 'Confirm password',

    newPassword: 'New password',

    otp: 'Verification code'

};


export default function AuthPage({
    mode
}: {
    mode: string;
}) {

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const [params] = useSearchParams();

    const [message, setMessage] = useState('');

    const [error, setError] = useState('');


    const {
        register,
        handleSubmit,
        getValues,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<Record<string, string>>({

        resolver: zodResolver(schemas[mode]),

        defaultValues: {
            email: params.get('email') || ''
        }

    });


    // Handle form submission

    const submit = async (
        data: Record<string, string>
    ) => {

        setError('');

        setMessage('');

        try {

            const query =
                '?email=' + encodeURIComponent(data.email);


            // Login

            if (mode === 'login') {

                const result = await authApi.login({

                    email: data.email,

                    password: data.password

                });


                const {
                    accessToken,
                    account
                } = result.data.data;


                // Update global Redux authentication state

                dispatch(
                    setCredentials({
                        accessToken,
                        account
                    })
                );
                
                  toast.success("Login successful", {

        description: `Welcome back, ${account.name}!`

    });

                // Navigate to homepage

                navigate('/', {
                    replace: true
                });

            }


            // Register

            else if (mode === 'register') {

                await authApi.register({

                    name: data.name,

                    email: data.email,

                    phone: data.phone,

                    password: data.password,

                    confirmPassword: data.confirmPassword

                });
                  toast.success("Registration successful", {
        description: "Please verify your email address."
    });

            

                navigate('/verify-otp' + query);

            }


            // Verify OTP

            else if (mode === 'verify-otp') {

                await authApi.verify(data);

                  toast.success("Email verified successfully", {
        description: "You can now log in."
    });

                navigate('/login' + query);

            }


            // Forgot password

            else if (mode === 'forgot-password') {

                await authApi.forgot(data.email);

                 toast.success("Password reset requested", {
        description: "If eligible, an OTP will be sent to your email."
    });

                navigate('/reset-password' + query);

            }


            // Reset password

            else {

                await authApi.reset(data);
                
                   toast.success("Password reset successful", {
        description: "Log in using your new password."
    });

                navigate('/login' + query);

            }

        } catch (e) {

           const errorMessage = axios.isAxiosError(e)

        ? e.response?.data?.message ||
          "Unable to connect. Please try again."

        : "Something went wrong.";


    setError(errorMessage);

    toast.error(errorMessage);

        }

    };


    // Resend OTP

    const handleResendOtp = async () => {

        try {

            await authApi.resend(getValues('email'));

            setMessage(
                'If eligible, a new code will be sent.'
            );

            setError('');

        } catch {

            setError(
                'Unable to resend. Try again later.'
            );

        }

    };


    return (

        <>

            <Navbar />

            <main className="auth-shell">

                <aside className="auth-art">

                    <h2>

                        Compare Prices.

                        <br />

                        Shop smarter.

                        <br />

                        Save more.

                    </h2>

                    <p>
                        Your favorite local shops,
                        one easy checkout.
                    </p>

                </aside>


                <section className="auth-panel">

                    <Link
                        className="logo"
                        to="/"
                    >
                        EasyBuy
                    </Link>


                    <h1>
                        {titles[mode]}
                    </h1>


                    <p>

                        {mode === 'login'

                            ? 'Sign in to continue shopping.'

                            : 'A smarter way to shop locally.'

                        }

                    </p>


                    <form onSubmit={handleSubmit(submit)}>

                        {fields[mode].map(name => (

                            <label key={name}>

                                {labels[name]}

                                <input

                                    {...register(name)}

                                    type={

                                        name.toLowerCase()
                                            .includes('password')

                                            ? 'password'

                                            : name === 'email'

                                                ? 'email'

                                                : 'text'

                                    }

                                    autoComplete={

                                        name === 'email'

                                            ? 'email'

                                            : name === 'password' &&
                                              mode === 'login'

                                                ? 'current-password'

                                                : name.toLowerCase()
                                                    .includes('password')

                                                    ? 'new-password'

                                                    : name === 'otp'

                                                        ? 'one-time-code'

                                                        : undefined

                                    }

                                />


                                {errors[name]?.message && (

                                    <small className="error">

                                        {String(
                                            errors[name]?.message
                                        )}

                                    </small>

                                )}

                            </label>

                        ))}


                        {mode === 'login' && (

                            <Link
                                className="forgot"
                                to="/forgot-password"
                            >

                                Forgot password?

                            </Link>

                        )}


                        {error && (

                            <p
                                role="alert"
                                className="error"
                            >

                                {error}

                            </p>

                        )}


                        {message && (

                            <p role="status">

                                {message}

                            </p>

                        )}


                        <button
                            type="submit"
                            className="button"
                            disabled={isSubmitting}
                        >

                            {isSubmitting

                                ? 'Please wait…'

                                : titles[mode]

                            }

                        </button>

                    </form>


                    {mode === 'verify-otp' && (

                        <button
                            type="button"
                            className="text-button"
                            onClick={handleResendOtp}
                        >

                            Resend code

                        </button>

                    )}


                    <p className="auth-switch">

                        {mode === 'login' ? (

                            <>

                                New to EasyBuy?{' '}

                                <Link to="/register">
                                    Sign up
                                </Link>

                            </>

                        ) : (

                            <>

                                Already registered?{' '}

                                <Link to="/login">
                                    Log in
                                </Link>

                            </>

                        )}

                    </p>

                </section>

            </main>

        </>

    );

}
