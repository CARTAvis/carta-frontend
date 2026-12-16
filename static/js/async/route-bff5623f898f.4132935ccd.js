"use strict";(globalThis.rspackChunkcarta_frontend_docs||=[]).push([["j4"],{U0q(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"unit-test-guidelines",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unit-test-guidelines",children:"#"}),"Unit test guidelines"]}),`
`,(0,i.jsx)(e.p,{children:"Guidelines for running and writing unit tests."}),`
`,(0,i.jsxs)(e.h2,{id:"running-unit-tests",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#running-unit-tests",children:"#"}),"Running unit tests"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"Install package dependencies:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm install"})})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"Build carta-protobuf and WebAssembly libraries:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm run build-protobuf"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm run build-libs"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm run build-wrappers"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"Run unit tests:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm test"})})})})}),`
`,(0,i.jsx)(e.p,{children:"Rstest runs the full suite by default. To run tests from a specific file or directory, pass its path:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"npm test -- src/utilities/math/math.test.ts"})})})})}),`
`,(0,i.jsxs)(e.p,{children:["Use ",(0,i.jsx)(e.code,{children:"npm test -- --help"})," to see the options supported by the installed Rstest version."]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"writing-unit-tests",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#writing-unit-tests",children:"#"}),"Writing unit tests"]}),`
`,(0,i.jsxs)(e.h3,{id:"structures",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#structures",children:"#"}),"Structures"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Directory structure: colocate the test file in the same directory and name with ",(0,i.jsx)(e.code,{children:".test.ts/tsx"})," suffix. For example,"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"└── src"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    └── components"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"        └── AComponent"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"            ├── AComponent.tsx"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"            ├── AComponent.scss"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"            └── AComponent.test.tsx"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    └── utilities"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"        └── math"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"            ├── math.ts"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"            └── math.test.ts"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Test code structure: use ",(0,i.jsx)(e.code,{children:"describe"})," to structure the tests. For example,"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"javascript",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"describe"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"[unit]"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" () "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    test"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"[expected behavior]"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" () "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {});"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    describe"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"[sub unit]"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" () "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"        test"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"[expected behavior]"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" () "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {});"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    });"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"});"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Make sure to implement low-level tests that focus on a certain class or function. Mock imported classes and functions with ",(0,i.jsx)(e.code,{children:"rs.mock"})," from ",(0,i.jsx)(e.code,{children:"@rstest/core"})," when necessary."]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"TypeScript enum: import TypeScript enum without index files to avoid compile failure."}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"testing-periodic-work",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#testing-periodic-work",children:"#"}),"Testing periodic work"]}),`
`,(0,i.jsx)(e.p,{children:"The backend, telemetry, and application singletons suppress their automatic intervals in the unit-test environment. Call the periodic operation directly when testing its effects."}),`
`,(0,i.jsxs)(e.h3,{id:"testing-react-components",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#testing-react-components",children:"#"}),"Testing React components"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Avoid mocking blueprint.js objects to prevent having complex setups."}),`
`,(0,i.jsx)(e.li,{children:"Avoid testing snapshots to prevent having large files in the codebase."}),`
`,(0,i.jsxs)(e.li,{children:["Follow ",(0,i.jsx)(e.a,{href:"https://testing-library.com/docs/queries/about/#priority",rel:"noopener noreferrer",target:"_blank",children:"the order of priority"})," suggested by React Testing Library when querying elements."]}),`
`]})]})}function l(s={}){let{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["next%2Fdocs%2Fcontributing%2Funit-test-guidelines.md"]={toc:[{id:"running-unit-tests",text:"Running unit tests",depth:2},{id:"writing-unit-tests",text:"Writing unit tests",depth:2},{id:"structures",text:"Structures",depth:3},{id:"testing-periodic-work",text:"Testing periodic work",depth:3},{id:"testing-react-components",text:"Testing React components",depth:3}],title:"Unit test guidelines",headingTitle:"Unit test guidelines",frontmatter:{}},n.d(e,{},{default:l})}}]);