import * as React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useTheme } from '@/src/theme/ThemeContext';
import {Formik} from "formik";
import * as yup from 'yup';
import {useNavigation} from "@react-navigation/native";
import Toast from "react-native-toast-message";
import {StackNavigationProp} from "@react-navigation/stack";
import {Icon, LockIcon, MailIcon} from "lucide-react-native";


const loginValidationSchema = yup.object().shape({
    email: yup
        .string()
        .email('Please enter a valid email')
        .required('Email is required'),
    password: yup
        .string()
        .min(6, ({ min }) => `Password must be at least ${min} characters`)
        .required('Password is required'),
});
const Login = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const navigation = useNavigation<StackNavigationProp<any>>();

    const submit = (values: any) => {
        console.log("Form values:", values);

        Toast.show({
            type: 'success',
            text1: 'Login Successful',

        });

        // navigation.navigate("catalog");
    };

    return (
        <View style={styles.container}>
            <Image source={require('@/assets/images/login.png')} style={styles.logo} />
            <Text style={styles.title}>Login</Text>
            <Formik
                validationSchema={loginValidationSchema}
                initialValues={{ email: '', password: '' }}
                onSubmit={submit}
            >
                {({
                      handleChange,
                      handleBlur,
                      handleSubmit,
                      values,
                      errors,
                      touched,
                      isValid,
                  }) => (
                    <>
                        <View style={styles.inputContainer}>
                            <MailIcon size={25} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Email"
                                keyboardType="email-address"
                                onChangeText={handleChange('email')}
                                onBlur={handleBlur('email')}
                                value={values.email}
                            />
                        </View>
                        {errors.email && touched.email && (
                            <Text style={styles.errorText}>{errors.email}</Text>
                        )}
                        <View style={styles.inputContainer}>
                            <LockIcon size={25} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                secureTextEntry
                                onChangeText={handleChange('password')}
                                onBlur={handleBlur('password')}
                                value={values.password}
                            />
                        </View>
                        {errors.password && touched.password && (
                            <Text style={styles.errorText}>{errors.password}</Text>
                        )}
                        {/*<TouchableOpacity onPress={() => navigation.navigate('catalog')}>*/}
                        {/*    <Text style={styles.forgotPassword}>Forgot Password?</Text>*/}
                        {/*</TouchableOpacity>*/}
                        <TouchableOpacity style={styles.button} onPress={() => handleSubmit()}>
                            <Text style={styles.buttonText}>Login</Text>
                        </TouchableOpacity>
                        {/*<TouchableOpacity onPress={() => navigation.navigate('SignUp')}>*/}
                        {/*    <Text style={styles.signUp}>*/}
                        {/*        Don't have an account? <Text style={styles.signUpLink}>Sign Up</Text>*/}
                        {/*    </Text>*/}
                        {/*</TouchableOpacity>*/}
                    </>
                )}
            </Formik>
        </View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.cardBackground,
        paddingHorizontal: 20,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.dropdownBorder,
        borderRadius: 10
    },
    logo: {
        height: 100,
        width: 100,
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
        marginBottom: 20,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: '100%',
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 20,
        color: '#000',
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#1E90FF',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
    },
    signUp: {
        color: '#000',
    },
    signUpLink: {
        color: '#1E90FF',
    },
    errorText: {
        color: 'red',
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
})

export default Login;