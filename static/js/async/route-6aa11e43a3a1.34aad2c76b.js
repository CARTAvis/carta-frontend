"use strict";(globalThis.rspackChunkcarta_frontend_docs||=[]).push([["zv"],{dBb(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"github-workflow",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#github-workflow",children:"#"}),"GitHub workflow"]}),`
`,(0,i.jsx)(s.p,{children:"The workflow for contributing to the codebase."}),`
`,(0,i.jsxs)(s.h2,{id:"creating-new-issues",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#creating-new-issues",children:"#"}),"Creating new issues"]}),`
`,(0,i.jsxs)(s.p,{children:["When creating new issues, please refer to ",(0,i.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/labels",rel:"noopener noreferrer",target:"_blank",children:"this page"})," for the available labels that can be added."]}),`
`,(0,i.jsxs)(s.p,{children:["If the issue is related to bug fixing, please use the ",(0,i.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/.github/ISSUE_TEMPLATE/bug_report.md",rel:"noopener noreferrer",target:"_blank",children:"bug report template"}),". Please make sure to fill in the template with all the necessary information, including the description, reproduction steps, and platform information. Providing reproduction steps is particularly helpful for resolving issues. Additionally, including testing images can be helpful for reproducing the issue."]}),`
`,(0,i.jsxs)(s.h2,{id:"contributing-to-the-codebase",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#contributing-to-the-codebase",children:"#"}),"Contributing to the codebase"]}),`
`,(0,i.jsxs)(s.h3,{id:"cloning-and-building-the-codebase",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cloning-and-building-the-codebase",children:"#"}),"Cloning and building the codebase"]}),`
`,(0,i.jsx)(s.p,{children:"To clone the codebase to your computer:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git clone git@github.com:CARTAvis/carta-frontend.git"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["For detailed instructions on building the codebase from source, please refer to the ",(0,i.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/README.md#development",rel:"noopener noreferrer",target:"_blank",children:"README file"}),"."]}),`
`,(0,i.jsxs)(s.h3,{id:"creating-a-branch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#creating-a-branch",children:"#"}),"Creating a branch"]}),`
`,(0,i.jsx)(s.p,{children:"Before making any changes to the codebase, create and check out to a new branch. It's recommended to use the following format for branch names:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'git checkout -b "[author]/[issue id]_[description_with_underscores]"'})})})})}),`
`,(0,i.jsx)(s.p,{children:'If the issue doesn\'t exist yet, please create a new issue. When you start working on the issue, update the GitHub Project status of the issue to "In Progress".'}),`
`,(0,i.jsxs)(s.h3,{id:"pushing-changes",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushing-changes",children:"#"}),"Pushing changes"]}),`
`,(0,i.jsx)(s.p,{children:"To stage and commit your changes:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git add ."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'git commit -m "a short description of the change"'})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Please note that Husky hooks run automatically during ",(0,i.jsx)(s.code,{children:"commit"})," and ",(0,i.jsx)(s.code,{children:"push"}),"."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"If the hook checks fail, fix the reported issues and retry."}),`
`,(0,i.jsxs)(s.li,{children:["If hooks are not available in your local clone, run ",(0,i.jsx)(s.code,{children:"npm install"})," (or ",(0,i.jsx)(s.code,{children:"npm run prepare"})," if install scripts were skipped)."]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"To push the branch to the remote repository:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git push"})})})})}),`
`,(0,i.jsxs)(s.h3,{id:"making-a-pull-request",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#making-a-pull-request",children:"#"}),"Making a pull request"]}),`
`,(0,i.jsxs)(s.h4,{id:"pull-request-template",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pull-request-template",children:"#"}),"Pull request template"]}),`
`,(0,i.jsxs)(s.p,{children:["When making a pull request from your branch, please use the ",(0,i.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/.github/pull_request_template.md",rel:"noopener noreferrer",target:"_blank",children:"pull request template"}),"."]}),`
`,(0,i.jsx)(s.p,{children:"In the description section, please provide details about your changes, including linked issues and companion pull requests (if there are), what is implemented or fixed, and how to test it."}),`
`,(0,i.jsx)(s.p,{children:"Each check item in the checklist section is explained below:"}),`
`,(0,i.jsx)(s.p,{children:"For linked issues (if there are): this section is for checking the status of the issues that are linked in the above description."}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"assignee and label added: assign yourself to the issue you are working on. Add labels to the issue."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"GitHub Project estimate added: provide an estimate for the time required to complete the issue. This estimation is useful for future development planning."}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"For the pull request: this section is for checking the status of the pull request and reviewing the code changes."}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"reviewers and assignee added: assign reviewers and an assignee to the pull request. The assignee will be responsible for merging the pull request."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"GitHub Project estimate added: provide an estimate for the time required to review the pull request."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"changelog updated / no changelog update needed: updating the changelog is required when the issue exists in the latest release and the changes have an impact on users. It is recommended to update the changelog when sending the pull request and to resolve changelog merge conflicts using the GitHub UI."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"unit test added (for functions with no dependenies): it is recommended to add unit tests for functions that are related to the code changes."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["API documentation added (for public variables and methods in stores): it is recommended to add API documentation for public variables and methods in stores that are related to the code changes. Check ",(0,i.jsx)(s.a,{href:"/docs/contributing/documentation-guidelines.html#writing-api-documentation",children:"here"})," for adding API documentation."]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"For dependencies: this section is for checking repositories that have dependencies on carta-frontend or are dependencies of carta-frontend."}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"e2e test passing / corresponding fix added: check if the end-to-end tests are passing. This will be checked during the review."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"protobuf version bumped / no protobuf version bumped needed: updating the protobuf version is required when the behavior of the protobuf messages is changed."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["protobuf updated to the latest dev commit / no protobuf update needed: updating the protobuf is required when there are changes in the carta-protobuf submodule. This can be done when the pull request is ready for merge. Check ",(0,i.jsx)(s.a,{href:"#merging-a-pull-request-with-protobuf-changes-required",children:"here"})," for the steps."]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["corresponding ICD test fix added (",(0,i.jsx)(s.code,{children:"BackendService"})," changed) / no ICD test fix needed (",(0,i.jsx)(s.code,{children:"BackendService"})," unchanged): updating ICD tests is required when there are changes in ",(0,i.jsx)(s.code,{children:"BackendService"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"user manual prepared (for large new features): preparing user manual updates in advance is required for large new features."}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"ci-checks",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ci-checks",children:"#"}),"CI checks"]}),`
`,(0,i.jsx)(s.p,{children:"Please ensure that the CI passes successfully when making the pull request. The CI checks various items:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Codebase formatting: Check ",(0,i.jsx)(s.a,{href:"/docs/contributing/developer-tips.html#checking-and-fixing-code-format",children:"here"})," for automatic codebase formatting."]}),`
`,(0,i.jsxs)(s.li,{children:["Production builds with different Node versions: The build will not be successful if the lint check fails. Check ",(0,i.jsx)(s.a,{href:"/docs/contributing/developer-tips.html#code-linting",children:"here"})," for details."]}),`
`,(0,i.jsxs)(s.li,{children:["Documentation page formatting: Check ",(0,i.jsx)(s.a,{href:"/docs/contributing/documentation-guidelines.html#formatting",children:"here"})," for automatic formatting."]}),`
`,(0,i.jsxs)(s.li,{children:["Production build of the documentation website: Details of building the website locally can be found ",(0,i.jsx)(s.a,{href:"/docs/contributing/documentation-guidelines.html#building-documentation",children:"here"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"merging-a-pull-request",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#merging-a-pull-request",children:"#"}),"Merging a pull request"]}),`
`,(0,i.jsx)(s.p,{children:"The assignee of the pull request is responsible for merging the pull request. When merging the pull request, ensure the following:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Sufficient reviewers have approved the pull request."}),`
`,(0,i.jsx)(s.li,{children:"All items in the checklist are completed."}),`
`,(0,i.jsx)(s.li,{children:"All CI checks have passed successfully."}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"After merging the pull request, make sure to close the linked issue if necessary. GitHub automatically closes issues when they are linked properly. Remember to delete the branch after the merge."}),`
`,(0,i.jsxs)(s.h4,{id:"merging-a-pull-request-with-protobuf-changes-required",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#merging-a-pull-request-with-protobuf-changes-required",children:"#"}),"Merging a pull request with protobuf changes required"]}),`
`,(0,i.jsx)(s.p,{children:"If the pull request requires changes in the carta-protobuf submodule and is ready for merge, follow these steps:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Merge the carta-protobuf branch in the repository."}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Check out the frontend branch:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git checkout [the frontend branch]"})})})})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Check out the dev branch of the protobuf submodule and pull the latest version:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"cd protobuf"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git checkout dev"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git pull"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"cd .."})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Commit and push the changes:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'git commit -a -m "update protobuf"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"git push"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:'Finally, you can check the item "protobuf updated to the latest dev commit" in the check list. The pull request is ready for merge if all the other checklist items are completed and the CI checks have passed.'}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"For the carta-backend repository, follow similar steps for the corresponding backend branch as in steps 2 to 5. Merge the frontend and backend pull requests simultaneously."}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["6.0.0%2Fdocs%2Fcontributing%2Fgithub-workflow.md"]={toc:[{id:"creating-new-issues",text:"Creating new issues",depth:2},{id:"contributing-to-the-codebase",text:"Contributing to the codebase",depth:2},{id:"cloning-and-building-the-codebase",text:"Cloning and building the codebase",depth:3},{id:"creating-a-branch",text:"Creating a branch",depth:3},{id:"pushing-changes",text:"Pushing changes",depth:3},{id:"making-a-pull-request",text:"Making a pull request",depth:3},{id:"pull-request-template",text:"Pull request template",depth:4},{id:"ci-checks",text:"CI checks",depth:4},{id:"merging-a-pull-request",text:"Merging a pull request",depth:3},{id:"merging-a-pull-request-with-protobuf-changes-required",text:"Merging a pull request with protobuf changes required",depth:4}],title:"GitHub workflow",headingTitle:"GitHub workflow",frontmatter:{}},r.d(s,{},{default:a})}}]);