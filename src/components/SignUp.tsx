import * as React from 'react';
import {
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useTheme } from '@/src/theme/ThemeContext';
import { Formik } from 'formik';
import * as yup from 'yup';
import Toast from 'react-native-toast-message';
import { router } from 'expo-router';
import {
    LockIcon,
    MailIcon,
    UserIcon,
    MapPinIcon, ArrowLeftIcon,
} from 'lucide-react-native';
import {useAddCustomer} from "@/src/hooks/useAddCustomer";
import {loginCustomer} from "@/src/services/login";
import {useAuth} from "@/src/components/AuthProvider";

const signUpValidationSchema = yup.object().shape({
    customerName: yup.string().required('Name is required'),
    email: yup
        .string()
        .email('Please enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .min(8, ({ min }) => `Password must be at least ${min} characters`)
        .required('Password is required'),
    // city: yup.string().required('City is required'),
});

const SignUp = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { addCustomer, loading, error } = useAddCustomer();
    const { refreshAuth } = useAuth();

    const submit = async (values: any) => {
        try {
            await addCustomer(values.customerName, values.email, values.password, values.phoneNumber?.trim() || null);

            await loginCustomer(values.email, values.password);
            await refreshAuth();

            Toast.show({
                type: 'success',
                text1: 'Account created successfully',
            });

            router.back();
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Sign up failed',
                text2: error.message,
            });
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <ArrowLeftIcon size={28} color={theme.colors.text} />
                </TouchableOpacity>
                <Image
                    source={require('@/assets/images/signup.png')}
                    style={styles.logo}
                />

                <Text style={styles.title}>Create Account</Text>

                <Formik
                    validationSchema={signUpValidationSchema}
                    initialValues={{
                        customerName: '',
                        email: '',
                        password: '',
                        phoneNumber: '',
                        // city: '',
                    }}
                    onSubmit={submit}
                >
                    {({
                          handleChange,
                          handleBlur,
                          handleSubmit,
                          values,
                          errors,
                          touched,
                      }) => (
                        <>
                            {/* Name */}
                            <Input
                                icon={<UserIcon size={25} />}
                                placeholder="Name"
                                value={values.customerName}
                                onChangeText={handleChange('customerName')}
                                onBlur={handleBlur('customerName')}
                                error={touched.customerName && errors.customerName}
                                styles={styles}
                            />

                            {/* Email */}
                            <Input
                                icon={<MailIcon size={25} />}
                                placeholder="Email"
                                keyboardType="email-address"
                                value={values.email}
                                onChangeText={handleChange('email')}
                                onBlur={handleBlur('email')}
                                error={touched.email && errors.email}
                                styles={styles}
                            />

                            {/* Password */}
                            <Input
                                icon={<LockIcon size={25} />}
                                placeholder="Password"
                                secureTextEntry
                                value={values.password}
                                onChangeText={handleChange('password')}
                                onBlur={handleBlur('password')}
                                error={touched.password && errors.password}
                                styles={styles}
                            />

                            {/* PhoneNumber */}
                            <Input
                                icon={<LockIcon size={25} />}
                                placeholder="Phonenumber (Optional)"
                                secureTextEntry
                                value={values.phoneNumber}
                                onChangeText={handleChange('phoneNumber')}
                                onBlur={handleBlur('phoneNumber')}
                                styles={styles}
                            />

                            {/* City */}
                            {/*<Input*/}
                            {/*    icon={<MapPinIcon size={25} />}*/}
                            {/*    placeholder="City"*/}
                            {/*    value={values.city}*/}
                            {/*    onChangeText={handleChange('city')}*/}
                            {/*    onBlur={handleBlur('city')}*/}
                            {/*    error={touched.city && errors.city}*/}
                            {/*    styles={styles}*/}
                            {/*/>*/}

                            <TouchableOpacity
                                style={styles.button}
                                onPress={() => handleSubmit()}
                            >
                                <Text style={styles.buttonText}>
                                    {loading ? "Creating..." : "Sign Up"}
                                </Text>
                            </TouchableOpacity>

                        </>
                    )}
                </Formik>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

/* ---------- Reusable Input ---------- */

const Input = ({
                   icon,
                   error,
                   styles,
                   ...props
               }: any) => (
    <>
        <TouchableOpacity activeOpacity={1} style={styles.inputContainer}>
            {icon}
            <TextInput
                style={styles.input}
                placeholderTextColor="#999"
                {...props}
            />
        </TouchableOpacity>
        {error && <Text style={styles.errorText}>{error}</Text>}
    </>
);

/* ---------- Styles ---------- */

const createStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: theme.colors.cardBackground,
            paddingHorizontal: 20,
            paddingVertical: 40,
        },
        logo: {
            height: 150,
            width: 150,
            resizeMode: 'contain',
            marginBottom: 20,
        },
        title: {
            fontSize: 32,
            marginBottom: 40,
            fontWeight: 'bold',
            color: theme.colors.text,
        },
        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            width: '100%',
            height: 50,
            backgroundColor: '#f1f1f1',
            borderRadius: 8,
            paddingHorizontal: 10,
            marginBottom: 10,
        },
        input: {
            flex: 1,
            height: '100%',
            marginLeft: 10,
        },
        button: {
            width: '100%',
            height: 50,
            backgroundColor: '#1E90FF',
            borderRadius: 8,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 20,
            marginBottom: 20,
        },
        buttonText: {
            color: '#fff',
            fontSize: 18,
        },
        signUp: {
            color: theme.colors.text,
        },
        signUpLink: {
            color: '#1E90FF',
        },
        errorText: {
            color: 'red',
            alignSelf: 'flex-start',
            marginBottom: 10,
        },
        backButton: {
            position: 'absolute',
            top: 10,
            left: 10,
            zIndex: 10,
            padding: 8,
            borderRadius: 20,
        },

    });

export default SignUp;
