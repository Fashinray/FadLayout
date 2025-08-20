import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const Register = () => {
  const RegisterSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().required("Required"),
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4">Registration</h2>
        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={RegisterSchema}
          onSubmit={(values) => console.log(values)}
        >
          <Form className="space-y-4">
            <div>
              <Field name="name" placeholder="Name" className="w-full p-2 border rounded"/>
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
            </div>

            <div>
              <Field name="email" type="email" placeholder="Email" className="w-full p-2 border rounded"/>
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
            </div>

            <div>
              <Field name="password" type="password" placeholder="Password" className="w-full p-2 border rounded"/>
              <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
            </div>

            <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
              Register
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Register;
