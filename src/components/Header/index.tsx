import { HeaderH1, HeaderSection } from "./styles";
//Refactorizar codigo 
interface HeaderProps{
    appName: string;
}

const Header = ({appName}: HeaderProps) =>{
    return (
        <HeaderSection>
            <HeaderH1>{appName}</HeaderH1>
        </HeaderSection>
    )
}
export default Header;


