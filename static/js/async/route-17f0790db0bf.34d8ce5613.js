"use strict";(globalThis.rspackChunkcarta_frontend_docs||=[]).push([[7],{MG(e,r,s){s.N(r);var a=s.r("X1"),n=s.r("l");function t(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",hr:"hr",p:"p",pre:"pre",span:"span",...n.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(r.h1,{id:"class-imagegenerationjobstore",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#class-imagegenerationjobstore",children:"#"}),"Class: ImageGenerationJobStore"]}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L266",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:266"})]}),`
`,(0,a.jsx)(r.p,{children:"The jobs that make moment images and PV images for scripts."}),`
`,(0,a.jsx)(r.p,{children:`A job starts at once and runs in the background. A script then reads its status and progress,
waits for it, or cancels it. This way a script does not need to guess how long a large cube
takes. The jobs are kept until the session ends. An ended job keeps only the file IDs of its images.`}),`
`,(0,a.jsxs)(r.h2,{id:"constructors",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#constructors",children:"#"}),"Constructors"]}),`
`,(0,a.jsxs)(r.h3,{id:"constructor",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#constructor",children:"#"}),"Constructor"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"new"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:" ImageGenerationJobStore"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(appStore): ImageGenerationJobStore;"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L270",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:270"})]}),`
`,(0,a.jsxs)(r.h4,{id:"parameters",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"appstore",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#appstore",children:"#"}),"appStore"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/classes/AppStore.html",children:(0,a.jsx)(r.code,{children:"AppStore"})})}),`
`,(0,a.jsxs)(r.h4,{id:"returns",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"ImageGenerationJobStore"})}),`
`,(0,a.jsxs)(r.h2,{id:"methods",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#methods",children:"#"}),"Methods"]}),`
`,(0,a.jsxs)(r.h3,{id:"canceljob",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#canceljob",children:"#"}),"cancelJob()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"cancelJob"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(jobId): "}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:";"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L386",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:386"})]}),`
`,(0,a.jsx)(r.p,{children:`Cancels a running job. Images that the backend still makes for it are closed without being
shown. Does nothing when the job has already ended.`}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-1",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"jobid",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#jobid",children:"#"}),"jobId"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-1",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"void"})}),`
`,(0,a.jsxs)(r.h4,{id:"throws",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#throws",children:"#"}),"Throws"]}),`
`,(0,a.jsxs)(r.p,{children:["When there is no job with the ID ",(0,a.jsx)(r.code,{children:"jobId"}),"."]}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"cancelwaitingmomentjob",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cancelwaitingmomentjob",children:"#"}),"cancelWaitingMomentJob()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"cancelWaitingMomentJob"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(frame): "}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"void"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:";"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L395",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:395"})]}),`
`,(0,a.jsxs)(r.p,{children:["Cancels the moment job of the image ",(0,a.jsx)(r.code,{children:"frame"}),` when the job still waits for the region data. The
GUI calls it when the user cancels in the progress dialog. A job that has sent its request
ends with the answer of the backend to the cancel.`]}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-2",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-2",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"frame",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#frame",children:"#"}),"frame"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/classes/FrameStore.html",children:(0,a.jsx)(r.code,{children:"FrameStore"})})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-2",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-2",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"void"})}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"getjob",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#getjob",children:"#"}),"getJob()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"getJob"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(jobId): ImageGenerationJobState;"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L376",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:376"})]}),`
`,(0,a.jsx)(r.p,{children:"Returns what a script reads about a job."}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-3",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-3",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"jobid-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#jobid-1",children:"#"}),"jobId"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-3",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-3",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/interfaces/ImageGenerationJobState.html",children:(0,a.jsx)(r.code,{children:"ImageGenerationJobState"})})}),`
`,(0,a.jsxs)(r.h4,{id:"throws-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#throws-1",children:"#"}),"Throws"]}),`
`,(0,a.jsxs)(r.p,{children:["When there is no job with the ID ",(0,a.jsx)(r.code,{children:"jobId"}),"."]}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"hasrunningjobs",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hasrunningjobs",children:"#"}),"hasRunningJobs()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"hasRunningJobs"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(): boolean;"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L407",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:407"})]}),`
`,(0,a.jsx)(r.p,{children:`Returns whether a job is running. A running job adds its images to the session later, also
while it waits for the region data.`}),`
`,(0,a.jsxs)(r.h4,{id:"returns-4",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-4",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"boolean"})}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"startmoments",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#startmoments",children:"#"}),"startMoments()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"startMoments"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(fileId"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" settings): number;"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L280",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:280"})]}),`
`,(0,a.jsxs)(r.p,{children:["Starts a job that makes moment images of the image with the file ID ",(0,a.jsx)(r.code,{children:"fileId"}),"."]}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-4",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-4",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"fileid",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fileid",children:"#"}),"fileId"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsxs)(r.h5,{id:"settings",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#settings",children:"#"}),"settings"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/interfaces/MomentJobSettings.html",children:(0,a.jsx)(r.code,{children:"MomentJobSettings"})})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-5",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-5",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsx)(r.p,{children:"the ID of the job."}),`
`,(0,a.jsxs)(r.h4,{id:"throws-2",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#throws-2",children:"#"}),"Throws"]}),`
`,(0,a.jsxs)(r.p,{children:[`When a workspace is loading, when the image is not open, when an animation plays,
when the image already makes moment images, when `,(0,a.jsx)(r.code,{children:"momentProblemOf"}),` finds a problem,
or when the settings are not valid.`]}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"startpv",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#startpv",children:"#"}),"startPv()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsx)(r.code,{children:(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"startPv"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(fileId"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" settings): number;"})]})})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L330",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:330"})]}),`
`,(0,a.jsxs)(r.p,{children:["Starts a job that makes a PV image of the image with the file ID ",(0,a.jsx)(r.code,{children:"fileId"}),"."]}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-5",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-5",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"fileid-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fileid-1",children:"#"}),"fileId"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsxs)(r.h5,{id:"settings-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#settings-1",children:"#"}),"settings"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/interfaces/PvJobSettings.html",children:(0,a.jsx)(r.code,{children:"PvJobSettings"})})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-6",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-6",children:"#"}),"Returns"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"number"})}),`
`,(0,a.jsx)(r.p,{children:"the ID of the job."}),`
`,(0,a.jsxs)(r.h4,{id:"throws-3",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#throws-3",children:"#"}),"Throws"]}),`
`,(0,a.jsxs)(r.p,{children:[`When a workspace is loading, when the image is not open, when an animation plays,
when the image already makes a PV image, when `,(0,a.jsx)(r.code,{children:"pvProblemOf"}),` finds a problem, or when
the settings are not valid.`]}),`
`,(0,a.jsx)(r.hr,{}),`
`,(0,a.jsxs)(r.h3,{id:"channelrangeof",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#channelrangeof",children:"#"}),"channelRangeOf()"]}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,a.jsxs)(r.code,{children:[(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"static "}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"channelRangeOf"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"(frame"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" settings): "})]}),`
`,(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  |"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  max"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" number;"})]}),`
`,(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  min"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" number;"})]}),`
`,(0,a.jsx)(r.span,{className:"line",children:(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,a.jsxs)(r.span,{className:"line",children:[(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  |"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" undefined"}),(0,a.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:";"})]})]})})}),`
`,(0,a.jsxs)(r.p,{children:["Defined in: ",(0,a.jsx)(r.a,{href:"https://github.com/CARTAvis/carta-frontend/blob/2a8b5920d23de1ee07da2da9138aac00a25c3885/src/stores/ImageGeneration/ImageGenerationJobStore.ts#L568",rel:"noopener noreferrer",target:"_blank",children:"src/stores/ImageGeneration/ImageGenerationJobStore.ts:568"})]}),`
`,(0,a.jsx)(r.p,{children:`Returns the channel range of a job as channel indices, with the smaller index first. Returns
nothing when the settings give no range.`}),`
`,(0,a.jsxs)(r.h4,{id:"parameters-6",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#parameters-6",children:"#"}),"Parameters"]}),`
`,(0,a.jsxs)(r.h5,{id:"frame-1",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#frame-1",children:"#"}),"frame"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.a,{href:"/next/api/stores/classes/FrameStore.html",children:(0,a.jsx)(r.code,{children:"FrameStore"})})}),`
`,(0,a.jsxs)(r.h5,{id:"settings-2",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#settings-2",children:"#"}),"settings"]}),`
`,(0,a.jsx)(r.p,{children:(0,a.jsx)(r.code,{children:"ChannelSettings"})}),`
`,(0,a.jsxs)(r.h4,{id:"returns-7",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#returns-7",children:"#"}),"Returns"]}),`
`,(0,a.jsxs)(r.p,{children:[`| {
`,(0,a.jsx)(r.code,{children:"max"}),": ",(0,a.jsx)(r.code,{children:"number"}),`;
`,(0,a.jsx)(r.code,{children:"min"}),": ",(0,a.jsx)(r.code,{children:"number"}),`;
}
| `,(0,a.jsx)(r.code,{children:"undefined"})]}),`
`,(0,a.jsxs)(r.h4,{id:"throws-4",children:[(0,a.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#throws-4",children:"#"}),"Throws"]}),`
`,(0,a.jsx)(r.p,{children:`When the settings give both channels and spectral values, or a range that the image
cannot use.`})]})}function i(e={}){let{wrapper:r}={...n.R(),...e.components};return r?(0,a.jsx)(r,{...e,children:(0,a.jsx)(t,{...e})}):t(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["next%2Fapi%2Fstores%2Fclasses%2FImageGenerationJobStore.md"]={toc:[{id:"constructors",text:"Constructors",depth:2},{id:"constructor",text:"Constructor",depth:3},{id:"parameters",text:"Parameters",depth:4},{id:"returns",text:"Returns",depth:4},{id:"methods",text:"Methods",depth:2},{id:"canceljob",text:"cancelJob()",depth:3},{id:"parameters-1",text:"Parameters",depth:4},{id:"returns-1",text:"Returns",depth:4},{id:"throws",text:"Throws",depth:4},{id:"cancelwaitingmomentjob",text:"cancelWaitingMomentJob()",depth:3},{id:"parameters-2",text:"Parameters",depth:4},{id:"returns-2",text:"Returns",depth:4},{id:"getjob",text:"getJob()",depth:3},{id:"parameters-3",text:"Parameters",depth:4},{id:"returns-3",text:"Returns",depth:4},{id:"throws-1",text:"Throws",depth:4},{id:"hasrunningjobs",text:"hasRunningJobs()",depth:3},{id:"returns-4",text:"Returns",depth:4},{id:"startmoments",text:"startMoments()",depth:3},{id:"parameters-4",text:"Parameters",depth:4},{id:"returns-5",text:"Returns",depth:4},{id:"throws-2",text:"Throws",depth:4},{id:"startpv",text:"startPv()",depth:3},{id:"parameters-5",text:"Parameters",depth:4},{id:"returns-6",text:"Returns",depth:4},{id:"throws-3",text:"Throws",depth:4},{id:"channelrangeof",text:"channelRangeOf()",depth:3},{id:"parameters-6",text:"Parameters",depth:4},{id:"returns-7",text:"Returns",depth:4},{id:"throws-4",text:"Throws",depth:4}],title:"Class: ImageGenerationJobStore",headingTitle:"Class: ImageGenerationJobStore",frontmatter:{}},s.d(r,{},{default:i})}}]);