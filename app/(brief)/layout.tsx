import Workspace from "../../components/Workspace";
import { OpeningIntro } from "../../components/OpeningIntro";
export default function BriefLayout({children}:{children:React.ReactNode}) {
  return <OpeningIntro><Workspace/>{children}</OpeningIntro>;
}