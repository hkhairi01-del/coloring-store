"use client";
import {useEffect,useState} from "react";
import {detect,RTL} from "./i18n";
export function useLang(country?:string):[string,(l:string)=>void]{
  const [l,s]=useState("en");
  useEffect(()=>{s(detect(country))},[country]);
  useEffect(()=>{document.documentElement.lang=l;document.documentElement.dir=RTL.includes(l)?"rtl":"ltr"},[l]);
  return [l,x=>{try{localStorage.setItem("lang",x)}catch{}s(x)}];
}
