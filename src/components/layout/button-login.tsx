import { cookies } from "next/headers";
import { LoginAreaButton } from "../login-area/login-area-button";

export const ButtonLogin = async () => {
  const cookieStore = await cookies(); //me da acesso aos cookies
  const token = cookieStore.get("token"); //me da acesso ao cookies token
  return (
    <div>
      <LoginAreaButton initialState={token ? true : false} />
    </div>
  );
};
