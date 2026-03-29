import React, { createContext, useContext, useState } from "react";

interface RationUser {
  id: string;
  name: string;
  name_ta: string | null;
  mobile: string;
  family_members: number;
  ration_shop_id: string | null;
}

interface Entitlement {
  id: string;
  rice_kg: number;
  sugar_kg: number;
  kerosene_litre: number;
  distribution_date: string;
  month: string;
}

interface UserContextType {
  user: RationUser | null;
  setUser: (u: RationUser | null) => void;
  entitlement: Entitlement | null;
  setEntitlement: (e: Entitlement | null) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
  entitlement: null,
  setEntitlement: () => {},
  logout: () => {},
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<RationUser | null>(null);
  const [entitlement, setEntitlement] = useState<Entitlement | null>(null);

  const logout = () => {
    setUser(null);
    setEntitlement(null);
  };

  return (
    <UserContext.Provider value={{ user, setUser, entitlement, setEntitlement, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
