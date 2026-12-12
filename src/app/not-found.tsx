import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
       <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-24">
         <p className="eyebrow">Error 404</p>
         <h1 className="display-xl mt-6">
            Track not
            <br /> 
            found <span className="text-accent">.</span>
         </h1>
         <p className="mt-8 max-w-md text-muted">
            This page doesn&apos;t exist or may have moved.
         </p>
         <ButtonLink
           href="/"
           variant="light"
           size="lg"
           className="mt-10"
           icon={ArrowLeft}
         >
            Back to Home
         </ButtonLink>
       </section> 
    )
}