"use client";
import {useLang} from "@/lib/use-lang";
import {tr} from "@/lib/i18n";
export default function T({k}:{k:string}){const [l]=useLang();return <>{tr(l,k)}</>}
