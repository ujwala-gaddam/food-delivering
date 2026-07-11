import { useForm } from "react-hook-form";
import type { RegisterRequest } from "../interfaces/RegisterRequest";
import { serviceRegister } from "../service/RegisterService";

function Register() {

  const { register, handleSubmit, reset } =
    useForm<RegisterRequest>();

  const onSubmit = async (data: RegisterRequest) => {
    try {

      const response = await serviceRegister(data);

      console.log(response);

      alert("User Registered Successfully");

      reset();

    } catch (err) {

      console.log(err);

      alert("Registration Failed");

    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <input
        type="text"
        {...register("name")}
        placeholder="Name"
      />

      <br /><br />

      <input
        type="email"
        {...register("email")}
        placeholder="Email"
      />

      <br /><br />

      <input
        type="password"
        {...register("password")}
        placeholder="Password"
      />

      <br /><br />

      <input
        type="text"
        {...register("phoneNo")}
        placeholder="Phone Number"
      />

      <br /><br />

      <button type="submit">
        Register
      </button>

    </form>
  );
}

export default Register;