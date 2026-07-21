"use client";
import {FcGoogle} from "react-icons/fc";
import Button from "../../UiElements/Button";
import Input from "../../UiElements/Input";
import { isEmail, minLength } from "@/helpers/validators";
import classes from "./Sing-up.module.css";
import { useCallback } from "react";
import useForm from "@/hooks/useForm";

const formValidators = {
  email: isEmail,
  password: minLength,
};

const initialState = {
  email: { value: "", isValid: false, touched: false },
  password: { value: "", isValid: false, touched: false },
};

const SignUp = () => {
  const { formState, handleChange, handleTouch, formIsValid } = useForm({
    initialState,
    formValidators,
  });

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    console.log("sent");
  }, []);

  return (
    <div className={classes.container}>
      <div className={classes["card"]}>
        <h2 className={classes["title"]}>Sign Up</h2>
        <form className={classes["form"]} onSubmit={handleSubmit}>
            <Input
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="Write your email"
                onChange={handleChange}
                onBlur={handleTouch}
                value={formState.email.value}
                valid={formState.email.isValid}
                touched={formState.email.touched}
/>

            <Input
                id="password"
                name="password"
                type="password"
                label="Password"
                placeholder="Enter your password"
                onChange={handleChange}
                onBlur={handleTouch}
                value={formState.password.value}
                valid={formState.password.isValid}
                touched={formState.password.touched}
/>

<div className={classes.buttonGroup}>
  <Button
    type="submit"
    disabled={!formIsValid}
    className={classes["account"]}
  >
    Create Account
  </Button>

  <Button
    type="button"
    className={classes["button"]}
  >
    <span>Login</span>
  </Button>
</div>

<Button
  type="button"
  className={classes["buttonContainer"]}
>
  <FcGoogle size={20} />
  <span>Continue with Google</span>
</Button>
        </form>
      </div>
    </div>
  );
}
export default SignUp;