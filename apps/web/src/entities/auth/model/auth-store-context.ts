'use client'
import { AuthStore } from "@/entities/auth/model/auth-store";
import { createStrictContext } from "@/shared/lib/react";

export const AuthStoreContext = createStrictContext<AuthStore>();
