import React from 'react';
import { Composition } from 'remotion';
import './kit/fonts';
import './kit/pastel.css';
import './kit/pro.css';
import { AiThinkingBuild, calculateMetadata as thinkMeta, DUR as THINK_DUR } from './videos/ai-thinking-build';
import { calculateMetadata as v2Meta, DUR as V2_DUR, Volunteer2Talk2 } from './videos/volunteer2-talk2';
import { AiEraAssignment, calculateMetadata as aiEraMeta, DUR as AI_ERA_DUR } from './videos/ai-era-assignment';
import { ChicagoUniv, calculateMetadata as chicagoMeta, DUR as CHICAGO_DUR } from './videos/chicago-univ';
import { YeonsungAiClass, calculateMetadata as yeonsungMeta, DUR as YEONSUNG_DUR } from './videos/yeonsung-ai-class';
import { AiEraAssignmentPractice, calculateMetadata as practiceMeta, DUR as PRACTICE_DUR } from './videos/ai-era-assignment-practice';
import { calculateMetadata as nb3Meta, DUR as NB3_DUR, Nanobanana3Prof } from './videos/nanobanana3-prof';
import { calculateMetadata as mdMeta, DUR as MD_DUR, ModuAi } from './videos/modu-ai';
import { DUR as NOTE_DUR, NoteDemo } from './videos/note-demo';

// One <Composition> per video. New video: copy src/videos/ai-era-assignment, register it here.
export const RemotionRoot: React.FC = () => (
  <>
    {/* 노트 테마 견본 (네이비 + 황금) — NOTE-THEME.md */}
    <Composition id="note-demo" component={NoteDemo} durationInFrames={NOTE_DUR * 30} fps={30} width={1920} height={1080} />
    <Composition
      id="modu-ai"
      component={ModuAi}
      durationInFrames={MD_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={mdMeta}
    />
    <Composition
      id="nanobanana3-prof"
      component={Nanobanana3Prof}
      durationInFrames={NB3_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      calculateMetadata={nb3Meta}
    />
    <Composition
      id="ai-era-assignment"
      component={AiEraAssignment}
      durationInFrames={AI_ERA_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={aiEraMeta}
    />
    <Composition
      id="ai-era-assignment-practice"
      component={AiEraAssignmentPractice}
      durationInFrames={PRACTICE_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={practiceMeta}
    />
    <Composition
      id="ai-thinking-build"
      component={AiThinkingBuild}
      durationInFrames={THINK_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={thinkMeta}
    />
    <Composition
      id="yeonsung-ai-class"
      component={YeonsungAiClass}
      durationInFrames={YEONSUNG_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={yeonsungMeta}
    />
    <Composition
      id="volunteer2-talk2"
      component={Volunteer2Talk2}
      durationInFrames={V2_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={v2Meta}
    />
    <Composition
      id="chicago-univ"
      component={ChicagoUniv}
      durationInFrames={CHICAGO_DUR * 30}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ cues: [], sfx: true }}
      calculateMetadata={chicagoMeta}
    />
  </>
);
