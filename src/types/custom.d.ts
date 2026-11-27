declare module "*/Galaxy/Galaxy" {
  import React from "react";
  const Galaxy: React.ComponentType<any>;
  export default Galaxy;
}

declare module "*/TechText" {
  import React from "react";
  const TechText: React.ComponentType<Record<string, unknown>>;
  export default TechText;
}

declare module "*.mjs?url" {
  const src: string;
  export default src;
}

declare const __RESUME_HASH__: string;
