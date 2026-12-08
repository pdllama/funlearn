import { createContext, useContext } from "react";

/** Lets any page open the Contact Us drawer. */
export const ContactContext = createContext<() => void>(() => {});

export const useContact = () => useContext(ContactContext);
