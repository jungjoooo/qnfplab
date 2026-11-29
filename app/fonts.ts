import { Chakra_Petch, Nanum_Gothic } from "next/font/google";

export const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra",
});

export const nanum = Nanum_Gothic({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-nanum",
});
