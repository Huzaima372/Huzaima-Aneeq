// Explicit, curated icon imports. Using `import * as X from 'react-icons/xx'`
// pulls the *entire* icon set into the bundle; importing only what's
// referenced in data/*.json keeps the production bundle lean.
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import {
  SiPython, SiJavascript, SiCplusplus, SiPostgresql,
  SiNumpy, SiPandas, SiPlotly, SiScikitlearn,
  SiTensorflow, SiKeras, SiPytorch, SiOpencv,
  SiHuggingface, SiFastapi, SiFlask, SiStreamlit, SiDocker,
  SiReact, SiGit, SiLinux, SiGooglecolab, SiJupyter,
} from 'react-icons/si';
import {
  TbBrain, TbRoute, TbVectorTriangle, TbDatabase,
  TbBrandOpenai, TbMessageCode, TbApps, TbCode,
} from 'react-icons/tb';

export const iconMap = {
  FaGithub, FaLinkedin, FaEnvelope,
  SiPython, SiJavascript, SiCplusplus, SiPostgresql,
  SiNumpy, SiPandas, SiPlotly, SiScikitlearn,
  SiTensorflow, SiKeras, SiPytorch, SiOpencv,
  SiHuggingface, SiFastapi, SiFlask, SiStreamlit, SiDocker,
  SiReact, SiGit, SiLinux, SiGooglecolab, SiJupyter,
  TbBrain, TbRoute, TbVectorTriangle, TbDatabase,
  TbBrandOpenai, TbMessageCode, TbApps, TbCode,
};
