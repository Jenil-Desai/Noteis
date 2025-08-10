import { Route } from "wouter";
import { LoginScreen } from "./screens/authentication/Login";
import { WelcomeScreen } from "./screens/welcome/WelcomeScreen";
import { RegisterScreen } from "./screens/authentication/Register";
import { HomeScreen } from "./screens/home/HomeScreen";
import { CreateNoteScreen } from "./screens/notes/CreateNotes";

export const Routes = () => {
  return (
    <>
      <Route path="/" component={WelcomeScreen} />
      <Route path="/register" component={RegisterScreen} />
      <Route path="/login" component={LoginScreen} />
      <Route path="/home" component={HomeScreen} />
      <Route path={"/note/create"} component={CreateNoteScreen} />
    </>
  );
};
