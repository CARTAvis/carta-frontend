"use strict";(globalThis.rspackChunkcarta_frontend_docs||=[]).push([["uo3"],{xgc(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"github-workflow",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#github-workflow",children:"#"}),"GitHub workflow"]}),`
`,(0,n.jsx)(s.p,{children:"The workflow for contributing to the codebase."}),`
`,(0,n.jsxs)(s.h2,{id:"creating-new-issues",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#creating-new-issues",children:"#"}),"Creating new issues"]}),`
`,(0,n.jsxs)(s.p,{children:["When creating new issues, please refer to ",(0,n.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/labels",rel:"noopener noreferrer",target:"_blank",children:"this page"})," for the available labels that can be added."]}),`
`,(0,n.jsxs)(s.p,{children:["If the issue is related to bug fixing, please use the ",(0,n.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/.github/ISSUE_TEMPLATE/bug_report.md",rel:"noopener noreferrer",target:"_blank",children:"bug report template"}),". Please make sure to fill in the template with all the necessary information, including the description, reproduction steps, and platform information. Providing reproduction steps is particularly helpful for resolving issues. Additionally, including testing images can be helpful for reproducing the issue."]}),`
`,(0,n.jsxs)(s.h2,{id:"contributing-to-the-codebase",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#contributing-to-the-codebase",children:"#"}),"Contributing to the codebase"]}),`
`,(0,n.jsxs)(s.h3,{id:"cloning-and-building-the-codebase",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cloning-and-building-the-codebase",children:"#"}),"Cloning and building the codebase"]}),`
`,(0,n.jsx)(s.p,{children:"To clone the codebase to your computer:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git clone git@github.com:CARTAvis/carta-frontend.git"})})})})}),`
`,(0,n.jsxs)(s.p,{children:["For detailed instructions on building the codebase from source, please refer to the ",(0,n.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/README.md#development",rel:"noopener noreferrer",target:"_blank",children:"README file"}),"."]}),`
`,(0,n.jsxs)(s.h3,{id:"creating-a-branch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#creating-a-branch",children:"#"}),"Creating a branch"]}),`
`,(0,n.jsx)(s.p,{children:"Before making any changes to the codebase, create and check out to a new branch. It's recommended to use the following format for branch names:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'git checkout -b "[author]/[issue id]_[description_with_underscores]"'})})})})}),`
`,(0,n.jsx)(s.p,{children:'If the issue doesn\'t exist yet, please create a new issue. When you start working on the issue, update the GitHub Project status of the issue to "In Progress".'}),`
`,(0,n.jsxs)(s.h3,{id:"pushing-changes",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushing-changes",children:"#"}),"Pushing changes"]}),`
`,(0,n.jsx)(s.p,{children:"To stage and commit your changes:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git add ."})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'git commit -m "a short description of the change"'})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Please note that Husky hooks run automatically during ",(0,n.jsx)(s.code,{children:"commit"})," and ",(0,n.jsx)(s.code,{children:"push"}),"."]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"If the hook checks fail, fix the reported issues and retry."}),`
`,(0,n.jsxs)(s.li,{children:["If hooks are not available in your local clone, run ",(0,n.jsx)(s.code,{children:"npm install"})," (or ",(0,n.jsx)(s.code,{children:"npm run prepare"})," if install scripts were skipped)."]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"To push the branch to the remote repository:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git push"})})})})}),`
`,(0,n.jsxs)(s.h3,{id:"making-a-pull-request",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#making-a-pull-request",children:"#"}),"Making a pull request"]}),`
`,(0,n.jsxs)(s.h4,{id:"pull-request-template",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pull-request-template",children:"#"}),"Pull request template"]}),`
`,(0,n.jsxs)(s.p,{children:["When making a pull request from your branch, please use the ",(0,n.jsx)(s.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/dev/.github/pull_request_template.md",rel:"noopener noreferrer",target:"_blank",children:"pull request template"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"Fill in the main sections of the template:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Description"}),": explain what changed, why it changed, and note any user-facing impact."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Related work"}),": link resolved issues (for example, ",(0,n.jsx)(s.code,{children:"Closes #123"}),"), note any parent PR (",(0,n.jsx)(s.code,{children:"Stacked on #456"}),"), and update the ",(0,n.jsx)(s.code,{children:"Backend"}),", ",(0,n.jsx)(s.code,{children:"Protobuf"}),", and ",(0,n.jsx)(s.code,{children:"Schemas"})," branch table if testing requires branches other than ",(0,n.jsx)(s.code,{children:"dev"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Testing"}),": list the checks you ran and their results, include verification steps for reviewers, and note any checks still pending (leave empty if no suggestion is available)."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["In the ",(0,n.jsx)(s.strong,{children:"Checklist"})," section, mark each applicable item when complete and leave unrelated items unchecked. Each checklist item is explained below:"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Linked issues"}),": for checking the status of issues linked in the ",(0,n.jsx)(s.strong,{children:"Related work"})," section."]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Added an assignee and label: assign yourself to the issue you are working on and add appropriate labels."}),`
`,(0,n.jsx)(s.li,{children:"Added a GitHub Project estimate: provide an estimate for the time required to complete the issue. This estimation is useful for future development planning."}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Pull request"}),": for checking the status of the pull request and reviewing the code changes."]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Added reviewers and an assignee: assign reviewers and an assignee to the pull request. The assignee is responsible for merging the pull request."}),`
`,(0,n.jsx)(s.li,{children:"Added a GitHub Project estimate: provide an estimate for the time required to review the pull request."}),`
`,(0,n.jsx)(s.li,{children:"Updated the changelog or confirmed no update is needed: updating the changelog is required when the issue exists in the latest release and the changes have an impact on users. It is recommended to update the changelog when opening the pull request and to resolve changelog merge conflicts using the GitHub UI."}),`
`,(0,n.jsx)(s.li,{children:"Covered workspace snapshot and restore in code or tests, or confirmed they are unaffected: verify whether the changes affect saving or restoring workspaces, and update workspace serialization, restoration, and tests if needed."}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Dependencies and documentation"}),": for checking related repositories, submodules, tests, and user documentation."]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Verified the relevant end-to-end tests and updated or added coverage as needed: check that relevant end-to-end tests pass and add or update test coverage when behavior changes."}),`
`,(0,n.jsxs)(s.li,{children:["Updated protobuf to the latest ",(0,n.jsx)(s.code,{children:"dev"})," commits as needed: updating the ",(0,n.jsx)(s.code,{children:"protobuf"})," submodule is required when there are changes in ",(0,n.jsx)(s.code,{children:"carta-protobuf"}),". This can be done when the pull request is ready for merge. Check ",(0,n.jsx)(s.a,{href:"#merging-a-pull-request-with-protobuf-changes-required",children:"here"})," for the steps."]}),`
`,(0,n.jsxs)(s.li,{children:["Updated schemas to the latest ",(0,n.jsx)(s.code,{children:"dev"})," commits as needed: updating the ",(0,n.jsx)(s.code,{children:"schemas"})," submodule is required when there are changes in the ",(0,n.jsx)(s.code,{children:"schemas"})," repository. Merge the ",(0,n.jsx)(s.code,{children:"schemas"})," changes into ",(0,n.jsx)(s.code,{children:"dev"})," and update the submodule before merging."]}),`
`,(0,n.jsxs)(s.li,{children:["Updated or added ICD tests, or confirmed no change is needed: update or add ICD tests when the changes affect backend communication (such as ",(0,n.jsx)(s.code,{children:"BackendService"})," or ICD messages)."]}),`
`,(0,n.jsx)(s.li,{children:"Updated the user manual for major features as needed: prepare user manual updates for major new features or user-facing changes."}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"ci-checks",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ci-checks",children:"#"}),"CI checks"]}),`
`,(0,n.jsx)(s.p,{children:"Please ensure that the CI passes successfully when making the pull request. The CI checks various items:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Codebase formatting: Check ",(0,n.jsx)(s.a,{href:"/next/docs/contributing/developer-tips.html#checking-and-fixing-code-format",children:"here"})," for automatic codebase formatting."]}),`
`,(0,n.jsxs)(s.li,{children:["Production builds with different Node versions: The build will not be successful if the lint check fails. Check ",(0,n.jsx)(s.a,{href:"/next/docs/contributing/developer-tips.html#code-linting",children:"here"})," for details."]}),`
`,(0,n.jsxs)(s.li,{children:["Documentation page formatting: Check ",(0,n.jsx)(s.a,{href:"/next/docs/contributing/documentation-guidelines.html#formatting",children:"here"})," for automatic formatting."]}),`
`,(0,n.jsxs)(s.li,{children:["Production build of the documentation website: Details of building the website locally can be found ",(0,n.jsx)(s.a,{href:"/next/docs/contributing/documentation-guidelines.html#building-documentation",children:"here"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"merging-a-pull-request",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#merging-a-pull-request",children:"#"}),"Merging a pull request"]}),`
`,(0,n.jsx)(s.p,{children:"The assignee of the pull request is responsible for merging the pull request. When merging the pull request, ensure the following:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Sufficient reviewers have approved the pull request."}),`
`,(0,n.jsx)(s.li,{children:"All items in the checklist are completed."}),`
`,(0,n.jsx)(s.li,{children:"All CI checks have passed successfully."}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"After merging the pull request, make sure to close the linked issue if necessary. GitHub automatically closes issues when they are linked properly. Remember to delete the branch after the merge."}),`
`,(0,n.jsxs)(s.h4,{id:"merging-a-pull-request-with-protobuf-changes-required",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#merging-a-pull-request-with-protobuf-changes-required",children:"#"}),"Merging a pull request with protobuf changes required"]}),`
`,(0,n.jsx)(s.p,{children:"If the pull request requires changes in the carta-protobuf submodule and is ready for merge, follow these steps:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"Merge the carta-protobuf branch in the repository."}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"Check out the frontend branch:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git checkout [the frontend branch]"})})})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"Check out the dev branch of the protobuf submodule and pull the latest version:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"cd protobuf"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git checkout dev"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git pull"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"cd .."})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"Commit and push the changes:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'git commit -a -m "update protobuf"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"git push"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:['Finally, you can check the item "Updated protobuf to the latest ',(0,n.jsx)(s.code,{children:"dev"}),' commits as needed." in the checklist. The pull request is ready for merge if all the other checklist items are completed and the CI checks have passed.']}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"For the carta-backend repository, follow similar steps for the corresponding backend branch as in steps 2 to 5. Merge the frontend and backend pull requests simultaneously."}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["next%2Fdocs%2Fcontributing%2Fgithub-workflow.md"]={toc:[{id:"creating-new-issues",text:"Creating new issues",depth:2},{id:"contributing-to-the-codebase",text:"Contributing to the codebase",depth:2},{id:"cloning-and-building-the-codebase",text:"Cloning and building the codebase",depth:3},{id:"creating-a-branch",text:"Creating a branch",depth:3},{id:"pushing-changes",text:"Pushing changes",depth:3},{id:"making-a-pull-request",text:"Making a pull request",depth:3},{id:"pull-request-template",text:"Pull request template",depth:4},{id:"ci-checks",text:"CI checks",depth:4},{id:"merging-a-pull-request",text:"Merging a pull request",depth:3},{id:"merging-a-pull-request-with-protobuf-changes-required",text:"Merging a pull request with protobuf changes required",depth:4}],title:"GitHub workflow",headingTitle:"GitHub workflow",frontmatter:{}},r.d(s,{},{default:a})}}]);