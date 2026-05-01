import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";

export const GlovalStyle = createGlobalStyle`
${reset}

body, buttom{
font-family: ${props => props.thme.font.base};
},
a {
text-decoration: none;
},
`

