/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { InstitutionalProvider, useInstitutional } from './context/InstitutionalContext';
import { LayoutShell } from './components/LayoutShell';
import { MethodologyNote } from './components/MethodologyNote';
import { ProvenanceDrawer } from './components/ProvenanceDrawer';
import { ComponentStressModal } from './components/ComponentStressModal';
import { ExecutiveDashboardView } from './components/views/ExecutiveDashboardView';
import { Abp1View } from './components/views/Abp1View';
import { Abp2View } from './components/views/Abp2View';
import { TreesView } from './components/views/TreesView';
import { TheoryOfChangeView } from './components/views/TheoryOfChangeView';
import { ObjectivesView } from './components/views/ObjectivesView';
import { PoaScheduleView } from './components/views/PoaScheduleView';
import { BudgetFundingView } from './components/views/BudgetFundingView';
import { GovernanceView } from './components/views/GovernanceView';
import { MealSystemView } from './components/views/MealSystemView';
import { RiskManagementView } from './components/views/RiskManagementView';
import { StressSimulatorView } from './components/views/StressSimulatorView';
import { AuditComparisonView } from './components/views/AuditComparisonView';
import { ReportsCenterView } from './components/views/ReportsCenterView';
import { SettingsDataView } from './components/views/SettingsDataView'; import { CoverView } from './components/views/CoverView'; import { CommunityView } from './components/views/CommunityView';

const ActiveModuleRouter: React.FC = () => {
  const { activeModule } = useInstitutional();
  return (
    <>
      <ActiveModuleView />
      <MethodologyNote moduleId={activeModule} />
    </>
  );
};

const ActiveModuleView: React.FC = () => {
  const { activeModule } = useInstitutional();

  switch (activeModule) {
    case 'cover': return <CoverView />; case 'community': return <CommunityView />; case 'executive':
      return <ExecutiveDashboardView />;
    case 'abp1':
      return <Abp1View />;
    case 'abp2':
      return <Abp2View />;
    case 'trees':
      return <TreesView />;
    case 'toc':
      return <TheoryOfChangeView />;
    case 'objectives':
      return <ObjectivesView />;
    case 'poa':
      return <PoaScheduleView />;
    case 'budget':
      return <BudgetFundingView />;
    case 'governance':
      return <GovernanceView />;
    case 'meal':
      return <MealSystemView />;
    case 'risks':
      return <RiskManagementView />;
    case 'stress':
      return <StressSimulatorView />;
    case 'audit':
      return <AuditComparisonView />;
    case 'reports':
      return <ReportsCenterView />;
    case 'settings':
      return <SettingsDataView />;
    default:
      return <ExecutiveDashboardView />;
  }
};

export default function App() {
  return (
    <InstitutionalProvider>
      <LayoutShell>
        <ActiveModuleRouter />
      </LayoutShell>
      <ProvenanceDrawer />
      <ComponentStressModal />
    </InstitutionalProvider>
  );
}
