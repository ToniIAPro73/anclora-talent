import type { UiLocale } from '@/lib/ui-preferences/preferences';
import type { ProductTemplateCopyKey } from '@/lib/templates/product-templates';
import type {
  MarketingFaqItem,
  MarketingNav,
  MarketingProductStory,
  MarketingUseCase,
} from '@/components/marketing/marketing-data';

export type AppMessages = {
  shell: {
    brand: string;
    navLabel: string;
    navDashboard: string;
    navNewProject: string;
    navCancel: string;
    navProjects: string;
    topbarEyebrow: string;
    topbarTitle: string;
    topbarSubtitle: string;
    mobileMenuLabel: string;
    themeLabel: string;
    localeLabel: string;
    themeDark: string;
    themeLight: string;
    localeSpanish: string;
    localeEnglish: string;
    userMenuLabel: string;
    userMenuEyebrow: string;
    userMenuProfile: string;
    userMenuSettings: string;
    userMenuUnavailable: string;
    signOut: string;
    signingOut: string;
  };
  settings: {
    eyebrow: string;
    title: string;
    accessMethodsTitle: string;
    accessMethodsDescription: string;
    identityLabel: string;
    identityLinked: string;
    identityNotLinked: string;
    linkedAs: string;
    linkButton: string;
    linking: string;
    unlinkButton: string;
    unlinking: string;
    unlinkConfirm: string;
    unavailable: string;
    passwordLabel: string;
    passwordSet: string;
    passwordNotSet: string;
    passwordHint: string;
    setPasswordLink: string;
    lastMethodTitle: string;
    lastMethod: string;
    linkedOk: string;
    unlinkedOk: string;
    errorTitle: string;
    errors: { link_conflict: string; unlink: string; load: string };
  };
  auth: {
    email: string;
    password: string;
    fullName: string;
    showPassword: string;
    hidePassword: string;
    signIn: string;
    signingIn: string;
    forgotPassword: string;
    forgotPasswordTitle: string;
    forgotPasswordDescription: string;
    sendRecoveryEmail: string;
    sendingRecoveryEmail: string;
    recoveryRequestAccepted: string;
    recoveryUnavailable: string;
    recoveryRequestFailed: string;
    backToSignIn: string;
    resetPasswordTitle: string;
    resetPasswordDescription: string;
    newPassword: string;
    confirmPassword: string;
    resetPassword: string;
    resettingPassword: string;
    passwordResetSuccess: string;
    passwordResetError: string;
    invalidResetToken: string;
    passwordMismatch: string;
    noAccount: string;
    signUp: string;
    createAccount: string;
    creatingAccount: string;
    haveAccount: string;
    passwordRequirements: string;
    socialAccess: string;
    google: string;
    github: string;
    socialComingSoon: string;
    identityContinue: string;
    identityConnecting: string;
    identityNoticeTitle: string;
    identityNoAccount: string;
    identityRegister: string;
    localAccess: string;
    identityErrors: Record<'email_in_use' | 'email_unverified' | 'retry' | 'exchange' | 'unavailable' | 'link_conflict' | 'link_session', string>;
    oauthCancelled: string;
    oauthInvalidState: string;
    oauthError: string;
    legalPrefix: string;
    terms: string;
    legalMiddle: string;
    privacy: string;
    legalSuffix: string;
    error: string;
    emailInUse: string;
    invalidEmail: string;
    invalidPassword: string;
    invalidFullName: string;
    registerError: string;
  };
  editor: {
    deviceMobile: string;
    deviceTablet: string;
    deviceDesktop: string;
    singlePageMode: string;
    doublePageMode: string;
    doublePageModeUnavailable: string;
    inlineUnavailable: string;
    blockUnavailable: string;
    fontFamily: string;
    fontSearch: string;
    fontSize: string;
    textColor: string;
    colorDefault: string;
    bold: string;
    italic: string;
    strike: string;
    alignLeft: string;
    alignCenter: string;
    alignRight: string;
    alignJustify: string;
    bulletList: string;
    orderedList: string;
    insertImage: string;
    insertPageBreak: string;
    removePageBreak: string;
    undo: string;
    redo: string;
    placeholder: string;
    bulletDisc: string;
    bulletCircle: string;
    bulletSquare: string;
    bulletDiamond: string;
    bulletArrow: string;
    bulletCheck: string;
    chapterPrevious: string;
    chapterNext: string;
    pagePrevious: string;
    pageNext: string;
    zoomOut: string;
    zoomIn: string;
    closeEditor: string;
    saved: string;
    close: string;
    cancel: string;
    saving: string;
    save: string;
    unsavedChanges: string;
  };
  landing: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    heroTrust: string;
    heroSecondaryCta: string;
    heroCollageCoverLabel: string;
    heroCollageEditorLabel: string;
    heroCollageSpreadLabel: string;
    nav: MarketingNav;
    productStory: MarketingProductStory;
    useCasesEyebrow: string;
    useCasesTitle: string;
    useCasesDescription: string;
    useCases: readonly MarketingUseCase[];
    pricingEyebrow: string;
    pricingTitle: string;
    pricingDescription: string;
    pricingPlanName: string;
    pricingPrice: string;
    pricingCadence: string;
    pricingFeaturesTitle: string;
    pricingCta: string;
    pricingFootnote: string;
    pricingFeatures: readonly string[];
    faqEyebrow: string;
    faqTitle: string;
    faqDescription: string;
    faqItems: readonly MarketingFaqItem[];
    finalEyebrow: string;
    finalTitle: string;
    finalNote: string;
    finalCtaButton: string;
    finalCtaSecondary: string;
  };
  dashboard: {
    workspaceCount: string;
    workspaceEmptyTitle: string;
    workspaceEmptyDescription: string;
    workspaceNoResults: string;
    workspaceNoResultsDescription: string;
    workspaceError: string;
    workspaceErrorDescription: string;
    workspaceRetry: string;
    workspaceLoading: string;
    workspaceGrid: string;
    workspaceList: string;
    workspaceActivity: string;
    workspaceUpdated: string;
    workspaceViewAll: string;
    workspaceNoActivity: string;
    workspaceQuote: string;
    workspaceManuscript: string;
    workspaceLastEdited: string;
    eyebrow: string;
    title: string;
    activeProjectsOne: string;
    activeProjectsMany: string;
    createProject: string;
    sectionEyebrow: string;
    sectionTitle: string;
    sectionNewProject: string;
    loadMore: string;
    projectsModalTitle: string;
    projectsModalClose: string;
    projectsModalCountOne: string;
    projectsModalCountMany: string;
    projectsTableTitle: string;
    projectsTableSubtitle: string;
    projectsTableAuthor: string;
    projectsTableCreated: string;
    projectsTableUpdated: string;
    projectsTablePages: string;
    projectsTableChapters: string;
    projectsTableStatus: string;
    projectsTableActions: string;
    projectsTableEmptyTitle: string;
    projectsTableEmptyDescription: string;
    projectsTablePageStatus: string;
    projectsTablePrevious: string;
    projectsTableNext: string;
    projectsStatusDraft: string;
    projectsStatusActive: string;
    projectsSearchLabel: string;
    projectsSearchPlaceholder: string;
    projectsSearchClear: string;
    projectsSortLabel: string;
    projectsSortRecent: string;
    projectsSortOldest: string;
    projectsSortTitle: string;
    projectsStatusFilterLabel: string;
    projectsStatusFilterAll: string;
    projectsResultCount: string;
    projectsDuplicateTitle: string;
    emptyEyebrow: string;
    emptyFallbackEyebrow: string;
    emptyTitle: string;
    emptyFallbackTitle: string;
    emptyDescription: string;
    emptyFallbackDescription: string;
    emptyAction: string;
  };
  project: {
    newEyebrow: string;
    newBack: string;
    newTitle: string;
    newDescription: string;
    createFormEyebrow: string;
    createFormTitle: string;
    createFormDescription: string;
    titleLabel: string;
    titlePlaceholder: string;
    sourceDocumentLabel: string;
    sourceDocumentHint: string;
    documentModeLabel: string;
    documentModeFixedPdfTitle: string;
    documentModeFixedPdfDesc: string;
    documentModeFixedPdfRecommended: string;
    documentModeEditableTitle: string;
    documentModeEditableDesc: string;
    fixedPdfIncludedBadge: string;
    fixedPdfIncludedStepBody: string;
    fixedPdfPreviewLoading: string;
    fixedPdfPreviewError: string;
    fixedPdfExportLabel: string;
    fixedPdfCompositionNotApplicable: string;
    fixedPdfDocxUnavailable: string;
    fixedPdfEpubUnavailable: string;
    fixedPdfHtmlUnavailable: string;
    fixedPdfMarkdownUnavailable: string;
    createEditableCopyButton: string;
    fixedPdfStorageErrorTitle: string;
    fixedPdfStorageErrorBody: string;
    importSizeLimitTitle: string;
    importSizeLimitDescription: string;
    importDropTitle: string;
    importDropHint: string;
    importStructureHint: string;
    importChooseAnother: string;
    importLocalFallbackWarning: string;
    createOptionalManuscriptLabel: string;
    createOptionalManuscriptHint: string;
    createOptionalStructureLabel: string;
    newProjectBaseDocumentTitle: string;
    newProjectBaseDocumentDescription: string;
    newProjectEditorialStyleTitle: string;
    newProjectEditorialStyleDescription: string;
    newProjectStyleNone: string;
    newProjectStyleNoneDescription: string;
    newProjectStyleTalent: string;
    newProjectStyleTalentDescription: string;
    newProjectStyleTalentUnavailable: string;
    newProjectStyleSaved: string;
    newProjectStyleSavedDescription: string;
    newProjectStyleReference: string;
    newProjectStyleReferenceDescription: string;
    newProjectSavedStylesEmpty: string;
    newProjectCreateFromDocument: string;
    newProjectReferenceTitle: string;
    newProjectReferenceDescription: string;
    newProjectReferenceAnalyse: string;
    newProjectReferenceAnalysing: string;
    newProjectReferenceSelected: string;
    newProjectReferenceChange: string;
    newProjectReferenceRemove: string;
    newProjectReferenceAnalyseError: string;
    newProjectReferenceWhatWeAnalyse: string;
    newProjectReferenceWhatWeDoNotCopy: string;
    newProjectReferenceProfileDetected: string;
    newProjectReferenceSave: string;
    newProjectReferenceSaveName: string;
    newProjectReferenceSaved: string;
    newProjectBrandTitle: string;
    newProjectBrandDescription: string;
    newProjectStep1Title: string;
    newProjectStep1Description: string;
    newProjectSummaryEyebrow: string;
    newProjectSummaryTitle: string;
    newProjectSummaryDescription: string;
    newProjectSummaryDocument: string;
    newProjectSummaryTemplate: string;
    newProjectSummaryStyle: string;
    newProjectSummaryBrand: string;
    newProjectSummaryReady: string;
    newProjectNoBrand: string;
    brandManualLabel: string;
    brandManualHint: string;
    brandManualAnalyzing: string;
    brandManualReady: string;
    brandManualError: string;
    brandManualRemove: string;
    brandComingSoonLabel: string;
    brandComingSoonDescription: string;
    createProjectPreprocessingBlocked: string;
    createProjectHint: string;
    createProjectAction: string;
    templateSelectorEyebrow: string;
    templateSelectorTitle: string;
    templateSelectorDescription: string;
    templateSelectorSelected: string;
    templateSelectorSelect: string;
    productTemplates: Record<
      ProductTemplateCopyKey,
      { name: string; description: string }
    >;
    cardPremium: string;
    cardUpdated: string;
    cardOpenEditor: string;
    cardPreview: string;
    cardDelete: string;
    cardDeleteConfirm: string;
    cardActionsMenu: string;
    editorEyebrow: string;
    editorOpenPreview: string;
    editorOpenCover: string;
    editorMetaEyebrow: string;
    editorLiveEyebrow: string;
    editorLiveDescription: string;
    editorTitleLabel: string;
    editorSubtitleLabel: string;
    editorAuthorLabel: string;
    editorChapterLabel: string;
    contentPrimaryEyebrow: string;
    contentPrimaryTitle: string;
    contentPrimaryDescription: string;
    contentPrimaryAction: string;
    contentAdvancedSummary: string;
    chapterActionEdit: string;
    chapterActionMoveUp: string;
    chapterActionMoveDown: string;
    chapterActionDelete: string;
    saveChanges: string;
    previewEyebrow: string;
    previewTitle: string;
    previewBackToEditor: string;
    previewOpenCover: string;
    previewCanvasEyebrow: string;
    previewCoverEyebrow: string;
    editorialMapTitle: string;
    editorialMapDescription: string;
    editorialMapOriginalColumn: string;
    editorialMapChaptersColumn: string;
    editorialMapPagesColumn: string;
    editorialMapGeneratedMeta: string;
    editorialMapInferredMeta: string;
    editorialMapAddedMeta: string;
    editorialMapRemovedMeta: string;
    editorialMapMergedMeta: string;
    coverEyebrow: string;
    coverTitle: string;
    coverBackEditor: string;
    coverBackPreview: string;
    coverFormEyebrow: string;
    coverTitleLabel: string;
    coverDefaultTitle: string;
    coverSubtitleLabel: string;
    coverAuthorLabel: string;
    coverPaletteLabel: string;
    coverBackgroundLabel: string;
    coverOpacityLabel: string;
    coverAdvancedSyncNotice: string;
    backCoverAdvancedSyncNotice: string;
    coverSave: string;
    coverNoImage: string;
    paletteObsidian: string;
    paletteTeal: string;
    paletteSand: string;
    importAnalyzing: string;
    importReady: string;
    importOcrAppliedLabel: string;
    importOcrBadgeLocal: string;
    importOcrBadgeService: string;
    importOcrBadgeBrowser: string;
    importChaptersDetected: string;
    importChapterDetected: string;
    importStructureDetected: string;
    importTitleDetected: string;
    importAuthorDetected: string;
    importConfidenceHigh: string;
    importConfidenceMedium: string;
    importConfidenceLow: string;
    importManuscriptTypeLabel: string;
    importManuscriptTypeEssay: string;
    importManuscriptTypeGuide: string;
    importManuscriptTypeNovel: string;
    importManuscriptTypeNonFiction: string;
    importWarningsLabel: string;
    importParseWarning: string;
    importChapterPreviewLabel: string;
    importErrorGeneric: string;
    importLegacyDocConversionError: string;
    importFileTooLarge: string;
    importFormatUnsupported: string;
    chapterSyncPageNumbers: string;
    chapterSyncPageNumbersTitle: string;
    chapterSyncPageNumbersHelper: string;
    chapterSyncPageNumbersDone: string;
    chapterSyncPageNumbersMissingIndex: string;
    coverOpenBackCover: string;
    advancedCoverEyebrow: string;
    advancedCoverLayoutLabel: string;
    advancedCoverFontLabel: string;
    advancedCoverAccentLabel: string;
    backCoverEyebrow: string;
    backCoverTitle: string;
    backCoverFormEyebrow: string;
    backCoverTitleLabel: string;
    backCoverBodyLabel: string;
    backCoverBodyPlaceholder: string;
    backCoverAuthorBioLabel: string;
    backCoverSave: string;
    backCoverBackToCover: string;
    previewExportButton: string;
    previewExportFilename: string;
    previewExportPdfButton: string;
    previewExportDocxButton: string;
    previewExportEpubButton: string;
    previewExportMarkdownButton: string;
    coverRenderImage: string;
    coverRenderImageDone: string;
    coverRenderedImageLabel: string;
    coverSwitchToAdvanced: string;
    coverSwitchToBasic: string;
    coverStudioEyebrow: string;
    coverStudioSimpleSummary: string;
    coverStudioAdvancedSummary: string;
    coverStudioCanvasLabel: string;
    coverStudioTemplateLabel: string;
    coverStudioFieldsLegend: string;
    coverStudioInspectorEmpty: string;
    coverStudioContentLabel: string;
    coverFieldResync: string;
    coverStudioAlignLabel: string;
    coverStudioAlignLeft: string;
    coverStudioAlignCenter: string;
    coverStudioAlignRight: string;
    coverStudioAlignJustify: string;
    coverStudioBold: string;
    coverStudioItalic: string;
    coverStudioFontSizeLabel: string;
    coverStudioLineHeightLabel: string;
    coverStudioCharSpacingLabel: string;
    coverStudioColorLabel: string;
    coverStudioVisibilityLabel: string;
    coverStudioSaveDesign: string;
    coverStudioSaved: string;
    stepContent: string;
    stepChapters: string;
    stepTemplate: string;
    stepCover: string;
    stepBackCover: string;
    stepPreview: string;
    stepCollaborate: string;
    stepAI: string;
    stepExport: string;
    stepContentDesc: string;
    stepChaptersDesc: string;
    stepTemplateDesc: string;
    stepCoverDesc: string;
    stepBackCoverDesc: string;
    stepPreviewDesc: string;
    stepCollaborateDesc: string;
    stepAIDesc: string;
    stepExportDesc: string;
    rulesPanelEyebrow: string;
    rulesPanelTitle: string;
    rulesPanelDescription: string;
    rulesPresetLabel: string;
    rulesPresetDefault: string;
    rulesPresetPrint: string;
    rulesPresetDigital: string;
    rulesPresetDefaultDesc: string;
    rulesPresetPrintDesc: string;
    rulesPresetDigitalDesc: string;
    rulesKeepTable: string;
    rulesTableFillGap: string;
    rulesFillGapLeaveSpace: string;
    rulesFillGapNextFloat: string;
    rulesKeepList: string;
    rulesKeepCode: string;
    rulesKeepQuote: string;
    rulesKeepCallout: string;
    rulesKeepImageCaption: string;
    rulesKeepWithNext: string;
    rulesMinLinesAfter: string;
    rulesWidowsOrphans: string;
    rulesChapterOddPage: string;
    rulesPageBreakBeforeChapter: string;
    rulesRestartFigures: string;
    rulesRestartTables: string;
    rulesPageNumberFormat: string;
    rulesFormatDecimal: string;
    rulesFormatLowerRoman: string;
    rulesFormatUpperRoman: string;
    rulesExportGate: string;
    rulesExportGateOff: string;
    rulesExportGateWarn: string;
    rulesExportGateBlock: string;
    rulesSave: string;
    rulesSaved: string;
    compositionSectionPaginationLabel: string;
    compositionSectionPaginationDesc: string;
    compositionSectionTypographyLabel: string;
    compositionSectionTypographyDesc: string;
    compositionSectionStructureLabel: string;
    compositionSectionStructureDesc: string;
    compositionSectionNumberingLabel: string;
    compositionSectionNumberingDesc: string;
    compositionSectionExportLabel: string;
    compositionSectionExportDesc: string;
    compositionPresetsHeading: string;
    compositionPresetsSubtitle: string;
    compositionResetAction: string;
    compositionMarginsHeading: string;
    compositionAppliedTypographyHeading: string;
    compositionAppliedTypographySubtitle: string;
    compositionEditTypographyAction: string;
    compositionSave: string;
    compositionSaved: string;
    compositionHealthSubtitle: string;
    compositionHealthCleanMessage: string;
    compositionHealthIssuesMessage: string;
    compositionPreflightSubtitle: string;
    compositionReviewInPreviewAction: string;
    compositionTipTitle: string;
    compositionTipBody: string;
    compositionTipDismiss: string;
    compositionStructureEmptyMessage: string;
    compositionStatViolationsLabel: string;
    compositionStatRecompositionsLabel: string;
    healthPanelEyebrow: string;
    healthPanelTitle: string;
    healthNoViolations: string;
    healthViolationsCount: string;
    healthViolationPage: string;
    healthGoToPreview: string;
    preflightTitle: string;
    preflightChannelKdp: string;
    preflightChannelIngramspark: string;
    preflightChannelKobo: string;
    preflightEmpty: string;
    preflightIssueCount: string;
    preflightSeverityError: string;
    preflightSeverityWarning: string;
    preflightSeverityInfo: string;
    preflightWorkspaceChannelsHeading: string;
    preflightWorkspaceChannelsSubtitle: string;
    preflightWorkspaceChannelKdpDesc: string;
    preflightWorkspaceChannelIngramDesc: string;
    preflightWorkspaceChannelKoboDesc: string;
    preflightWorkspaceGenericChannelLabel: string;
    preflightWorkspaceGenericChannelDesc: string;
    preflightWorkspaceStatusReady: string;
    preflightWorkspaceSummaryHeading: string;
    preflightWorkspaceSummarySubtitle: string;
    preflightWorkspaceStatBlocking: string;
    preflightWorkspaceStatWarnings: string;
    preflightWorkspaceStatInfo: string;
    preflightWorkspaceInfoNote: string;
    preflightWorkspaceIncidencesHeading: string;
    preflightWorkspaceIncidencesSubtitle: string;
    preflightWorkspaceFilterAll: string;
    preflightWorkspaceFilterErrors: string;
    preflightWorkspaceFilterWarnings: string;
    preflightWorkspaceFilterInfo: string;
    preflightWorkspaceAreaLabel: string;
    preflightWorkspaceImpactLabel: string;
    preflightWorkspaceImpactBlocking: string;
    preflightWorkspaceImpactWarning: string;
    preflightWorkspaceImpactInfo: string;
    preflightWorkspaceGoToMetadataAction: string;
    preflightWorkspaceGoToCompositionAction: string;
    preflightWorkspaceViewInPreviewAction: string;
    preflightWorkspaceAreaMetadata: string;
    preflightWorkspaceAreaStructure: string;
    preflightWorkspaceAreaAccessibility: string;
    preflightWorkspaceReadyHeading: string;
    preflightWorkspaceReadySubtitle: string;
    preflightWorkspaceReadyLabel: string;
    preflightWorkspaceChecklistHeading: string;
    preflightWorkspaceChecklistSubtitle: string;
    preflightWorkspaceChecklistOk: string;
    preflightWorkspaceNextActionHeading: string;
    preflightWorkspaceNextActionMetadata: string;
    preflightWorkspaceNextActionStructure: string;
    preflightWorkspaceNextActionAccessibility: string;
    preflightWorkspaceNextActionBody: string;
    preflightWorkspaceNextActionEmptyTitle: string;
    preflightWorkspaceNextActionEmptyBody: string;
    /** Localized message templates per preflight rule key (`{param}` placeholders). */
    preflightRules: Record<string, string>;
    aiAssistantEyebrow: string;
    aiEthicalCopy: string;
    aiProposeFix: string;
    aiProposalLoading: string;
    aiProposalError: string;
    aiProposalStale: string;
    aiProposalAccept: string;
    aiProposalReject: string;
    aiProposalApplying: string;
    aiModeCloud: string;
    aiModeLocal: string;
    aiAdvisoryBadge: string;
    aiDiffBefore: string;
    aiDiffAfter: string;
    aiChangeAdded: string;
    aiChangeRemoved: string;
    aiChangeChanged: string;
    aiChangeMoved: string;
    aiNoProposals: string;
    aiCoherenceButton: string;
    aiCoherenceLoading: string;
    aiCoherenceTitle: string;
    aiCoherenceEmpty: string;
    aiIssueBrokenRef: string;
    aiIssueDuplicateHeading: string;
    aiIssueMissingChapterHeading: string;
    aiProvenanceTitle: string;
    aiProvenanceSummary: string;
    aiCoAuthorEyebrow: string;
    aiCoAuthorEthicalCopy: string;
    aiCoAuthorChapterLabel: string;
    aiCoAuthorStyleAction: string;
    aiCoAuthorArchitectureAction: string;
    aiCoAuthorSummaryAction: string;
    aiCoAuthorNoProposal: string;
    aiWsTitle: string;
    aiWsTagline: string;
    aiWsActionsTitle: string;
    aiWsGroupWriting: string;
    aiWsGroupDocument: string;
    aiWsGroupFixes: string;
    aiWsToolStyle: string;
    aiWsToolStyleDesc: string;
    aiWsToolArchitecture: string;
    aiWsToolArchitectureDesc: string;
    aiWsToolSummary: string;
    aiWsToolSummaryDesc: string;
    aiWsToolCoherence: string;
    aiWsToolCoherenceDesc: string;
    aiWsToolFixes: string;
    aiWsToolFixesDesc: string;
    aiWsNeedsProvider: string;
    aiWsNeedsEditable: string;
    aiWsManuscript: string;
    aiWsTargetsTitle: string;
    aiWsWholeDocument: string;
    aiWsApplyTo: string;
    aiWsChaptersOne: string;
    aiWsChaptersMany: string;
    aiWsWordsMany: string;
    aiWsWordsOne: string;
    aiWsIdleTitle: string;
    aiWsIdleBody: string;
    aiWsRun: string;
    aiWsRunning: string;
    aiWsRunningCloud: string;
    aiWsRunningLocal: string;
    aiWsRunningTarget: string;
    aiWsProposalTitle: string;
    aiWsChangesTitle: string;
    aiWsAffected: string;
    aiWsTargetLabel: string;
    aiWsModeLabel: string;
    aiWsCloudMode: string;
    aiWsLocalMode: string;
    aiWsChangedOne: string;
    aiWsChangedMany: string;
    aiWsAddedOne: string;
    aiWsAddedMany: string;
    aiWsRemovedOne: string;
    aiWsRemovedMany: string;
    aiWsMovedOne: string;
    aiWsMovedMany: string;
    aiWsHeadingsOne: string;
    aiWsHeadingsMany: string;
    aiWsNoChanges: string;
    aiWsFrontMatter: string;
    aiWsKindChanged: string;
    aiWsKindAdded: string;
    aiWsKindRemoved: string;
    aiWsKindMoved: string;
    aiWsAccept: string;
    aiWsReject: string;
    aiWsApplying: string;
    aiWsApplied: string;
    aiWsRejected: string;
    aiWsStaleTitle: string;
    aiWsStaleBody: string;
    aiWsRegenerate: string;
    aiWsDiscard: string;
    aiWsErrorTitle: string;
    aiWsRetry: string;
    aiWsEmpty: string;
    aiWsUnavailableTitle: string;
    aiWsUnavailableBody: string;
    aiWsFixedPdfTitle: string;
    aiWsFixedPdfBody: string;
    aiWsContextTitle: string;
    aiWsContextProject: string;
    aiWsContextTarget: string;
    aiWsContextSize: string;
    aiWsContextBlocks: string;
    aiWsContextChapters: string;
    aiWsContextLanguage: string;
    aiWsContextVoice: string;
    aiWsVoiceApplied: string;
    aiWsVoiceNone: string;
    aiWsContextProcessing: string;
    aiWsProcessingCloud: string;
    aiWsProcessingNone: string;
    aiWsHistoryTitle: string;
    aiWsHistoryEmpty: string;
    aiWsHistoryApplied: string;
    aiWsHistoryBlocksOne: string;
    aiWsHistoryBlocksMany: string;
    aiWsHistoryNote: string;
    aiWsIssuesTitle: string;
    aiWsIssuesNone: string;
    aiWsIssueWarning: string;
    aiWsIssueIn: string;
    aiWsIssueProposalsTitle: string;
    aiWsFixesTitle: string;
    aiWsFixesEmpty: string;
    aiWsProposeFix: string;
    aiWsNoFixProposal: string;
    aiWsTargetsToggle: string;
    aiWsContextToggle: string;
    aiWsLiveReady: string;
    aiWsLiveLoading: string;
    aiWsGroupToggle: string;
    aiWsCapabilitiesTitle: string;
    aiWsAuditNote: string;
    exWsTitle: string;
    exWsFormatsTitle: string;
    exWsFormatsHint: string;
    exWsPdfDesc: string;
    exWsPdfOriginalDesc: string;
    exWsEpubDesc: string;
    exWsDocxDesc: string;
    exWsHtmlDesc: string;
    exWsMarkdownDesc: string;
    exWsKindFixed: string;
    exWsKindReflow: string;
    exWsKindEditable: string;
    exWsKindWeb: string;
    exWsKindText: string;
    exWsUnavailable: string;
    exWsUnavailableFixedPdf: string;
    exWsConfigTitle: string;
    exWsConfigHint: string;
    exWsPageSize: string;
    exWsPageSizeHint: string;
    exWsMargins: string;
    exWsMarginsValue: string;
    exWsTypography: string;
    exWsTypographyValue: string;
    exWsCoverRow: string;
    exWsBackCoverRow: string;
    exWsIncluded: string;
    exWsNumbering: string;
    exWsNumberingOn: string;
    exWsNumberingOff: string;
    exWsPdfSourceNote: string;
    exWsPdfOriginalNote: string;
    exWsEditComposition: string;
    exWsEpubNote: string;
    exWsEpubCoverNote: string;
    exWsEpubNav: string;
    exWsEpubNavValue: string;
    exWsDocxNote: string;
    exWsDocxStructure: string;
    exWsHtmlNote: string;
    exWsMarkdownNote: string;
    exWsMetadata: string;
    exWsTitleLabel: string;
    exWsAuthorLabel: string;
    exWsLanguageLabel: string;
    exWsIsbnLabel: string;
    exWsNotSet: string;
    exWsEditMetadata: string;
    exWsFileName: string;
    exWsCheckTitle: string;
    exWsCheckHint: string;
    exWsCheckContent: string;
    exWsCheckContentDetail: string;
    exWsCheckCover: string;
    exWsCheckBackCover: string;
    exWsCheckCoverOk: string;
    exWsCheckCoverEmpty: string;
    exWsCheckMetadata: string;
    exWsCheckFonts: string;
    exWsCheckImages: string;
    exWsCheckComposition: string;
    exWsCheckAi: string;
    exWsCheckOk: string;
    exWsCheckIssues: string;
    exWsCheckPartial: string;
    exWsAiRequired: string;
    exWsAiNotRequired: string;
    exWsAiUnconfirmed: string;
    exWsReview: string;
    exWsBlocksFormat: string;
    exWsFormatIssues: string;
    exWsReady: string;
    exWsReadyBody: string;
    exWsReadyWarnings: string;
    exWsAttention: string;
    exWsAttentionBody: string;
    exWsErrorsCount: string;
    exWsErrorsOne: string;
    exWsWarningsCount: string;
    exWsWarningsOne: string;
    exWsExport: string;
    exWsExporting: string;
    exWsResultTitle: string;
    exWsResultVerified: string;
    exWsResultFailed: string;
    exWsDownload: string;
    exWsRecentTitle: string;
    exWsRecentEmpty: string;
    exWsErrorTitle: string;
    exWsErrorHttp: string;
    exWsErrorNetwork: string;
    exWsLiveBusy: string;
    exWsLiveDone: string;
    exWsLiveFail: string;
    exWsLaunchTitle: string;
    exWsLaunchShow: string;
    exWsVNonEmpty: string;
    exWsVContentType: string;
    exWsVPdfHeader: string;
    exWsVPdfTrailer: string;
    exWsVPdfPages: string;
    exWsVZipPackage: string;
    exWsVDocxDocument: string;
    exWsVDocxText: string;
    exWsVEpubMimetype: string;
    exWsVEpubContainer: string;
    exWsVEpubPackage: string;
    exWsVEpubNavigation: string;
    exWsVEpubChapters: string;
    exWsVHtmlDocument: string;
    exWsVHtmlBody: string;
    exWsVMarkdownText: string;
    kdpDisclosureTitle: string;
    kdpDisclosureRequiredBadge: string;
    kdpDisclosureExemptBadge: string;
    kdpDisclosureHelper: string;
    exportGateBlockedMessage: string;
    exportGateWarnMessage: string;
    metadataPanelEyebrow: string;
    metadataPanelTitle: string;
    metadataPanelDescription: string;
    metadataIsbnLabel: string;
    metadataDescriptionLabel: string;
    metadataKeywordsLabel: string;
    metadataKeywordsHelper: string;
    metadataLanguageLabel: string;
    metadataSave: string;
    metadataSaved: string;
    brandPanelEyebrow: string;
    brandPanelTitle: string;
    brandPanelDescription: string;
    brandSelectLabel: string;
    brandNoneOption: string;
    brandStatusDraft: string;
    brandStatusActive: string;
    brandStatusDeprecated: string;
    brandActivateAction: string;
    brandUploadLabel: string;
    brandUploadAction: string;
    brandUploading: string;
    brandSaved: string;
    brandVersionLabel: string;
    brandWorkspaceIdentityHeading: string;
    brandWorkspaceIdentitySubtitle: string;
    brandWorkspaceSourceLabel: string;
    brandWorkspaceUploadDateLabel: string;
    brandWorkspaceChangeProfileAction: string;
    brandWorkspaceDisconnectAction: string;
    brandWorkspaceAboutHeading: string;
    brandWorkspaceAboutEmpty: string;
    brandWorkspacePaletteEmpty: string;
    brandWorkspaceTypefaceEmpty: string;
    brandWorkspaceNoProfileTitle: string;
    brandWorkspaceNoProfileBody: string;
    brandWorkspaceVisualSystemHeading: string;
    brandWorkspaceVisualSystemSubtitle: string;
    brandWorkspacePaletteHeading: string;
    brandWorkspaceTypographyHeading: string;
    brandWorkspaceTypographyDisplayCaption: string;
    brandWorkspaceTypographyBodyCaption: string;
    brandWorkspaceTokensHeading: string;
    brandWorkspaceTokenAccent: string;
    brandWorkspaceTokenSurface: string;
    brandWorkspaceTokenText: string;
    brandWorkspaceTokenAccentMuted: string;
    brandWorkspacePaletteRoleInk: string;
    brandWorkspacePaletteRolePaper: string;
    brandWorkspacePaletteRoleAccent: string;
    brandWorkspacePaletteRoleAccentMuted: string;
    brandWorkspaceApplicationHeading: string;
    brandWorkspaceApplicationSubtitle: string;
    brandWorkspaceSurfaceDocument: string;
    brandWorkspaceSurfaceExport: string;
    brandWorkspaceSurfaceCover: string;
    brandWorkspaceSurfaceBackCover: string;
    brandWorkspaceStatusApplied: string;
    brandWorkspaceStatusNotConnected: string;
    brandWorkspaceStatusNone: string;
    brandWorkspaceDocumentAppliedDesc: string;
    brandWorkspaceExportAppliedDesc: string;
    brandWorkspaceCoverNotConnectedDesc: string;
    brandWorkspaceBackCoverNotConnectedDesc: string;
    brandWorkspaceStatusHeading: string;
    brandWorkspaceStatusSubtitle: string;
    brandWorkspaceCheckManualTitle: string;
    brandWorkspaceCheckManualBody: string;
    brandWorkspaceCheckActiveTitle: string;
    brandWorkspaceCheckActiveBodyOk: string;
    brandWorkspaceCheckActiveBodyWarn: string;
    brandWorkspaceCheckSurfacesTitle: string;
    brandWorkspaceCheckSurfacesBody: string;
    brandWorkspaceCheckDecoupledTitle: string;
    brandWorkspaceCheckDecoupledBody: string;
    brandWorkspaceToolsHeading: string;
    brandWorkspaceToolsSubtitle: string;
    brandWorkspaceManageHeading: string;
    brandWorkspaceManageEmpty: string;
    brandWorkspaceApplyAction: string;
    brandWorkspaceAppliedBadge: string;
    brandWorkspaceInfoNote: string;
    brandWorkspaceUsageLabel: string;
    brandConfidenceHigh: string;
    brandConfidenceMedium: string;
    brandConfidenceLow: string;
    reimportButton: string;
    reimportDialogTitle: string;
    reimportDialogDescription: string;
    reimportAnalyzing: string;
    reimportConfirmLabel: string;
    reimportCancelLabel: string;
    reimportSummaryUpdate: string;
    reimportSummaryAdd: string;
    reimportSummaryKeep: string;
    reimportResultTitle: string;
    reimportDone: string;
    reimportError: string;
    structureToggleLabel: string;
    structureToggleHint: string;
    structureConfigureAction: string;
    structureConfiguredBadge: string;
    structureDialogTitle: string;
    structureDialogDescription: string;
    structureSourceUploadLabel: string;
    structureSourceSavedLabel: string;
    structureNoSavedProfiles: string;
    structureAnalyzing: string;
    structureConfirmTitle: string;
    structureHierarchyLine: string;
    structureSummaryLine: string;
    structureFunctionMissing: string;
    structureConfidencePrefix: string;
    structureSaveProfileLabel: string;
    structureProfileNamePlaceholder: string;
    structureConfirmAction: string;
    structureDiscardAction: string;
    structureError: string;
    referenceEditorialToggleLabel: string;
    referenceEditorialToggleHint: string;
    referenceEditorialConfigureAction: string;
    referenceEditorialTitle: string;
    referenceEditorialDescription: string;
    referenceEditorialStyleTab: string;
    referenceEditorialStructureTab: string;
    referenceEditorialUseAction: string;
    referenceEditorialNoStyle: string;
    referenceEditorialBody: string;
    referenceEditorialHeadings: string;
    referenceEditorialPage: string;
    referenceEditorialObservedWarning: string;
    referenceEditorialConfidenceHigh: string;
    referenceEditorialConfidenceMedium: string;
    referenceEditorialConfidenceLow: string;
    referenceEditorialSaveLabel: string;
    referenceEditorialSavedProfiles: string;
    healthRecomposedBadge: string;
    healthDiffTitle: string;
    healthDiffShift: string;
    healthDiffToc: string;
    healthDiffViolations: string;
    healthTelemetrySummary: string;
    healthRevertLabel: string;
    healthRevertAction: string;
    healthReverting: string;
    previewModalZoomOut: string;
    previewModalZoomIn: string;
    previewModalSingleView: string;
    previewModalSpreadView: string;
    previewModalLaptop: string;
    previewModalTablet: string;
    previewModalMobile: string;
    previewModalPrevious: string;
    previewModalNext: string;
    previewModalPage: string;
    previewModalOf: string;
    previewModalClose: string;
    previewModalAdvanced: string;
    previewModalTocShow: string;
    previewModalTocHide: string;
    previewModalTocHeading: string;
    previewModalZoomSlider: string;
    previewModalEmptyState: string;
    previewModalUntitledProject: string;
    previewModalUntitledChapter: string;
    previewModalCoverAlt: string;
    previewModalBackCoverAlt: string;
    pwTitle: string;
    pwRailTitle: string;
    pwModeGroup: string;
    pwModeDocument: string;
    pwModeSpread: string;
    pwModeCover: string;
    pwCoverFront: string;
    pwCoverBack: string;
    pwCoverSelector: string;
    pwPageLabel: string;
    pwPageOfTotal: string;
    pwPrevPage: string;
    pwNextPage: string;
    pwZoomOut: string;
    pwZoomIn: string;
    pwFit: string;
    pwFitTitle: string;
    pwFullscreen: string;
    pwExitFullscreen: string;
    pwExport: string;
    pwCompositionTitle: string;
    pwDestination: string;
    pwDestPrint: string;
    pwDestDesktop: string;
    pwDestTablet: string;
    pwDestEreader: string;
    pwViewPrint: string;
    pwViewDesktop: string;
    pwViewTablet: string;
    pwViewEreader: string;
    pwFormat: string;
    pwMargins: string;
    pwMarginTop: string;
    pwMarginBottom: string;
    pwMarginInner: string;
    pwMarginOuter: string;
    pwMarginsNote: string;
    pwPagesSection: string;
    pwPagesTotal: string;
    pwPagesContent: string;
    pwPagesPreliminary: string;
    pwPagesCover: string;
    pwPagesBackCover: string;
    pwPresent: string;
    pwAbsent: string;
    pwPreflight: string;
    pwPfFonts: string;
    pwPfImages: string;
    pwPfMetadata: string;
    pwPfComposition: string;
    pwPfSafeArea: string;
    pwPfOk: string;
    pwPfUnchecked: string;
    pwPfPartial: string;
    pwPfFindingsCount: string;
    pwPfGoToPage: string;
    pwFixedNotice: string;
    pwRecomposedNotice: string;
    pwSpreadUnavailable: string;
    pwThumbPage: string;
    pwRailToggle: string;
    pwPanelToggle: string;
    pwBusy: string;
    pwStageLabel: string;
    pwEmptyPage: string;
    onboardingEyebrow: string;
    onboardingStepLabel: string;
    onboardingStep1Title: string;
    onboardingStep1Body: string;
    onboardingStep2Title: string;
    onboardingStep2Body: string;
    onboardingStep3Title: string;
    onboardingStep3Body: string;
    onboardingNext: string;
    onboardingSkip: string;
    onboardingDone: string;
    onboardingClose: string;
    documentDataOpen: string;
    documentDataModalTitle: string;
    documentDataModalDescriptionPreCreate: string;
    documentDataModalDescriptionProject: string;
    documentDataCloseLabel: string;
    documentDataSourceBadgeVerified: string;
    documentDataSourceBadgeOdt: string;
    documentDataSourceBadgeNotExtracted: string;
    documentDataPlainTextHeading: string;
    documentDataPlainTextDescription: string;
    documentDataLinesLabel: string;
    documentDataWordsLabel: string;
    documentDataCharactersLabel: string;
    documentDataEncodingLabel: string;
    documentDataSourcePresentationHeading: string;
    documentDataPlainTextPresentation: string;
    documentDataCurrentPresentationHeading: string;
    documentDataTalentDefaultPresentation: string;
    documentDataCompositionHeading: string;
    documentDataFontFamilyLabel: string;
    documentDataFontSizeLabel: string;
    documentDataLineHeightLabel: string;
    documentDataMarginPresetLabel: string;
    documentDataMarginPresetCompact: string;
    documentDataMarginPresetNormal: string;
    documentDataMarginPresetSpacious: string;
    documentDataMarginPresetBookStyle: string;
    documentDataMarginPresetMinimal: string;
    documentDataMarginPresetCustom: string;
    documentDataMarginTopLabel: string;
    documentDataMarginBottomLabel: string;
    documentDataMarginLeftLabel: string;
    documentDataMarginRightLabel: string;
    documentDataStructureHeading: string;
    documentDataStructureHierarchyLabel: string;
    documentDataStructureMacroLabel: string;
    documentDataStructureObservedLabel: string;
    documentDataReferenceLabel: string;
    documentDataStructureVerified: string;
    documentDataStructureInferred: string;
    documentDataScopeHeading: string;
    documentDataScopeProjectLabel: string;
    documentDataScopeGlobalLabel: string;
    documentDataOverwriteLabel: string;
    documentDataBrandHeading: string;
    documentDataBrandProfileLabel: string;
    documentDataBrandNoneOption: string;
    documentDataBrandScopeProductLabel: string;
    documentDataBrandScopeAllLabel: string;
    documentDataBrandScopeHeading: string;
    documentDataHierarchyHint: string;
    documentDataCancelLabel: string;
    documentDataSaveLabel: string;
    documentDataSavingLabel: string;
    documentDataSaveError: string;
    documentDataConfirmLabel: string;
    documentDataReopenButton: string;
    documentDataSummaryHeading: string;
    documentDataTitleLabel: string;
    documentDataSubtitleLabel: string;
    documentDataAuthorLabel: string;
    documentDataCreatedLabel: string;
    documentDataPagesLabel: string;
    documentDataChaptersLabel: string;
    documentDataUnavailableValue: string;
    markdownSourceHeading: string;
    markdownSourceDescription: string;
    markdownImportModeHeading: string;
    markdownModeSourceSemanticTitle: string;
    markdownModeSourceSemanticDescription: string;
    markdownModeMaterializedTitle: string;
    markdownModeMaterializedDescription: string;
    markdownModeRecommended: string;
    markdownStructureHeading: string;
    markdownSourcePresentationHeading: string;
    markdownSourcePresentationNone: string;
    markdownCurrentPresentationHeading: string;
    markdownDefaultOrigin: string;
    markdownMaterializedOrigin: string;
    markdownMaterializedPresentationHeading: string;
    markdownStatH1: string;
    markdownStatH2: string;
    markdownStatH3: string;
    markdownStatH4: string;
    markdownStatParagraphs: string;
    markdownStatLists: string;
    markdownStatBlockquotes: string;
    markdownStatTables: string;
    markdownStatLinks: string;
    markdownStatImages: string;
    markdownStatCode: string;
    markdownStatFootnotes: string;
    contentPreviewAction: string;
    contentTabResumen: string;
    contentTabMetadatos: string;
    contentTabComposicion: string;
    contentTabMarca: string;
    contentTabPreflight: string;
    contentTabVersiones: string;
    contentSaving: string;
    contentSaved: string;
    contentSavedJustNow: string;
    contentSavedMinutesAgo: string;
    contentSummaryDocumentStateTitle: string;
    contentSummaryDocumentStateDescription: string;
    contentSummaryEditAction: string;
    contentSummaryEditMetadataAction: string;
    contentSummaryStatsChapter: string;
    contentSummaryStatsChapters: string;
    contentSummaryStatsWords: string;
    contentSummaryStatsCharacters: string;
    contentSummaryStatsReadingTime: string;
    contentSummaryStatsPages: string;
    contentSummaryCompositionSubtitle: string;
    contentSummaryConfigureAction: string;
    contentSummaryReviewRulesAction: string;
    contentSummaryRulePagination: string;
    contentSummaryRuleStructure: string;
    contentSummaryRuleMedia: string;
    contentSummaryRuleViolations: string;
    contentSummaryActiveCount: string;
    contentSummaryBrandSubtitle: string;
    contentSummaryBrandEmptyTitle: string;
    contentSummaryBrandEmptyBody: string;
    contentSummaryHealthSubtitle: string;
    contentSummaryHealthMetadataOkTitle: string;
    contentSummaryHealthMetadataOkBody: string;
    contentSummaryHealthMetadataWarnTitle: string;
    contentSummaryHealthMetadataWarnBody: string;
    contentSummaryHealthCompositionOkTitle: string;
    contentSummaryHealthCompositionOkBody: string;
    contentSummaryHealthCompositionWarnTitle: string;
    contentSummaryHealthCompositionWarnBody: string;
    contentSummaryHealthPreflightOkTitle: string;
    contentSummaryHealthPreflightOkBody: string;
    contentSummaryHealthPreflightWarnTitle: string;
    contentSummaryHealthPreflightWarnBody: string;
    contentSummaryPreflightSubtitle: string;
    contentSummaryActivityTitle: string;
    contentSummaryActivitySubtitle: string;
    contentSummaryActivityEmpty: string;
    contentSummaryViewHistoryAction: string;
    contentSummaryBottomAssistant: string;
    contentSummaryBottomCoherence: string;
    contentSummarySaveVersionAction: string;
    metadataIdentityTitle: string;
    metadataIdentitySubtitle: string;
    metadataSyncBanner: string;
    metadataChangeCoverAction: string;
    metadataCoverSyncCaption: string;
    metadataKeywordsChipHelper: string;
    metadataCompletenessTitle: string;
    metadataCompletenessSubtitle: string;
    metadataStatusComplete: string;
    metadataStatusMissing: string;
    metadataStatusPending: string;
    metadataStatusRecommended: string;
    metadataRecommendationsTitle: string;
    metadataRecommendationsBody: string;
    metadataSummaryTitle: string;
    metadataSaveHelper: string;
  };
  filestudio: {
    badgeLocal: string;
    badgeService: string;
    badgeBrowser: string;
    settingsEyebrow: string;
    settingsTitle: string;
    settingsDescription: string;
    statusLabel: string;
    statusPaired: string;
    statusPending: string;
    statusNone: string;
    pairTitle: string;
    pairRequestIdLabel: string;
    pairRequestIdHint: string;
    pairCodeLabel: string;
    pairSubmit: string;
    pairSubmitting: string;
    pairSuccess: string;
    pairError: string;
    optimizeButton: string;
    optimizeWorking: string;
    optimizeNoCover: string;
    optimizeSuccess: string;
    consentTitle: string;
    consentDescription: string;
    consentOperationLabel: string;
    consentModeLabel: string;
    consentFileLabel: string;
    consentFileCover: string;
    consentConfirm: string;
    consentReject: string;
    derivativesTitle: string;
    derivativesEmpty: string;
    derivativeView: string;
    operationResizeLabel: string;
    jobStatus: {
      queued: string;
      processing: string;
      completed: string;
      failed: string;
      cancelled: string;
      expired: string;
    };
    errors: {
      unavailable: string;
      limitConcurrent: string;
      limitDaily: string;
      noCover: string;
      notFound: string;
      pairingCodeInvalid: string;
      pairingExpired: string;
      deviceRevoked: string;
      repairRequired: string;
      operationUnavailable: string;
      uploadTooLarge: string;
      integrityFailed: string;
      consentRejected: string;
      agentOffline: string;
    };
  };
  launchPack: {
    title: string;
    description: string;
    generateButton: string;
    regenerateButton: string;
    generating: string;
    empty: string;
    versionLabel: string;
    staleBadge: string;
    pendingBadge: string;
    viewAsset: string;
    provenanceCompositor: string;
    provenanceOriginal: string;
    provenanceService: string;
    provenanceLocal: string;
    kinds: {
      epub: string;
      pdf: string;
      html: string;
      markdown: string;
      slides: string;
      image: string;
      mobi: string;
      azw3: string;
      audio: string;
      video: string;
    };
    errors: {
      unavailable: string;
      notFound: string;
    };
  };
  publishChannels: {
    title: string;
    description: string;
    kitTitle: string;
    generateKitButton: string;
    generatingKit: string;
    sheetTab: string;
    landingTab: string;
    copyButton: string;
    copiedBadge: string;
    draftDescriptionBadge: string;
    assetsLabel: string;
    disclosureLabel: string;
    gumroadTitle: string;
    gumroadDescription: string;
    gumroadDisabled: string;
    tokenLabel: string;
    tokenPlaceholder: string;
    saveTokenButton: string;
    savingToken: string;
    removeTokenButton: string;
    connectedBadge: string;
    priceLabel: string;
    pricePlaceholder: string;
    pushButton: string;
    pushing: string;
    pushSuccessLabel: string;
    modeApiBadge: string;
    hotmartTitle: string;
    hotmartDescription: string;
    exportButton: string;
    exporting: string;
    instructionsTitle: string;
    modeExportBadge: string;
    errors: {
      unavailable: string;
      notFound: string;
      notConfigured: string;
      auth: string;
      validation: string;
      circuitOpen: string;
      insufficientContent: string;
    };
  };
  collaboration: {
    title: string;
    description: string;
    openThreadsBadge: string;
    viewerRoleLabel: string;
    roleBadges: { author: string; editor: string; designer: string };
    teamTitle: string;
    emptyTeam: string;
    revokeButton: string;
    inviteTitle: string;
    inviteDescription: string;
    inviteEmailLabel: string;
    inviteEmailPlaceholder: string;
    inviteRoleLabel: string;
    inviteButton: string;
    invitingButton: string;
    inviteLinkLabel: string;
    copyButton: string;
    copiedBadge: string;
    noSeatTollNote: string;
    pendingInvitationsTitle: string;
    invitationExpiresLabel: string;
    cancelInvitationButton: string;
    commentsTitle: string;
    emptyComments: string;
    frontMatterChapter: string;
    commentPlaceholder: string;
    commentButton: string;
    replyPlaceholder: string;
    replyButton: string;
    resolveButton: string;
    openBadge: string;
    resolvedBadge: string;
    resolvedByLabel: string;
    suggestionsTitle: string;
    emptySuggestions: string;
    proposeButton: string;
    proposeSummaryPlaceholder: string;
    proposeTextPlaceholder: string;
    proposeSubmitButton: string;
    proposingButton: string;
    suggestionStatusBadges: { pending: string; accepted: string; rejected: string };
    decidedByLabel: string;
    acceptButton: string;
    rejectButton: string;
    wsTeamTitle: string;
    wsMembersOne: string;
    wsOpenThreadsOne: string;
    wsPendingSuggestionsOne: string;
    wsMembers: string;
    wsOpenThreads: string;
    wsPendingSuggestions: string;
    wsSummaryLabel: string;
    wsInviteCta: string;
    wsSoloTeam: string;
    wsMemberMenu: string;
    wsInviteDialogTitle: string;
    wsInviteDialogClose: string;
    wsInviteCancel: string;
    wsRoleEditorHint: string;
    wsRoleDesignerHint: string;
    wsInviteEmailInvalid: string;
    wsInviteCreated: string;
    wsLinkCopied: string;
    wsCopyLink: string;
    wsAllChapters: string;
    wsChapterFilter: string;
    wsReaderLabel: string;
    wsReaderHint: string;
    wsReaderAllNote: string;
    wsReaderEmpty: string;
    wsCommentOnBlock: string;
    wsBlockComments: string;
    wsReviewTabs: string;
    wsTabComments: string;
    wsTabSuggestions: string;
    wsFilterAll: string;
    wsFilterOpen: string;
    wsFilterResolved: string;
    wsFilterPending: string;
    wsFilterDecided: string;
    wsNoOpenComments: string;
    wsNoResolvedComments: string;
    wsNoComments: string;
    wsNoPendingSuggestions: string;
    wsNoSuggestions: string;
    wsReplyCount: string;
    wsReply: string;
    wsNewCommentPlaceholder: string;
    wsSendComment: string;
    wsViewInChapter: string;
    wsResolved: string;
    wsBlockThreadsHeading: string;
    wsCloseBlock: string;
    wsBefore: string;
    wsAfter: string;
    wsStaleNotice: string;
    wsDecisionQueue: string;
    wsSuggestionIn: string;
    wsProposeCorrection: string;
    wsProposeCancel: string;
    wsNoChangeDetail: string;
    wsYourRole: string;
    wsCapabilityAuthor: string;
    wsCapabilityEditor: string;
    wsCapabilityDesigner: string;
    wsFixedPdfNotice: string;
    wsTeamToggle: string;
    wsReviewToggle: string;
    wsOpenProject: string;
    wsCollabRouteTitle: string;
    wsStatusOpen: string;
    wsPendingStatus: string;
    invite: {
      title: string;
      description: string;
      roleLabel: string;
      acceptButton: string;
      acceptingButton: string;
      acceptedTitle: string;
      acceptedDescription: string;
      goToDashboardButton: string;
    };
    errors: {
      unavailable: string;
      forbidden: string;
      notFound: string;
      invalid: string;
      invalidEmail: string;
      invalidRole: string;
      alreadyCollaborator: string;
      expired: string;
      emailMismatch: string;
      alreadyAccepted: string;
      stale: string;
    };
  };
  history: {
    title: string;
    description: string;
    saveVersionButton: string;
    savingVersion: string;
    empty: string;
    versionLabel: string;
    sourceManualSave: string;
    sourceReimport: string;
    sourceRestore: string;
    compareFrom: string;
    compareTo: string;
    compareButton: string;
    comparing: string;
    selectVersions: string;
    diffEmpty: string;
    diffSummary: string;
    metadataChangedBadge: string;
    changeAdded: string;
    changeRemoved: string;
    changeChanged: string;
    changeMoved: string;
    unchaptered: string;
    restoreButton: string;
    restoring: string;
    currentBadge: string;
    summaryHeading: string;
    chaptersLabel: string;
    metadataLabel: string;
    metadataUnchanged: string;
    noChanges: string;
    initialVersionNote: string;
    comparisonHeading: string;
    actionsHeading: string;
    actionsSubtitle: string;
    restoreDesc: string;
    saveDesc: string;
    compareWithOtherAction: string;
    compareWithOtherDesc: string;
    currentVersionNote: string;
    errors: {
      unavailable: string;
      notFound: string;
      unchanged: string;
    };
  };
  /** Cover Studio v2 — layered design surface (Fase C: typography/image/background/color). */
  coverDesignSurface: {
    noSelection: string;
    multiSelection: string;
    addVerticalGuideLabel: string;
    addHorizontalGuideLabel: string;
    removeGuideLabel: string;
    clearGuidesLabel: string;
    templatesLabel: string;
    fields: {
      title: string;
      subtitle: string;
      author: string;
      body: string;
      authorBio: string;
      addFieldButtonLabel: string;
    };
    text: {
      contentLabel: string;
      fontFamilyLabel: string;
      fontSizeLabel: string;
      boldLabel: string;
      italicLabel: string;
      underlineLabel: string;
      colorLabel: string;
      alignLeftLabel: string;
      alignCenterLabel: string;
      alignRightLabel: string;
      alignJustifyLabel: string;
      verticalAlignLabel: string;
      verticalAlignTopLabel: string;
      verticalAlignMiddleLabel: string;
      verticalAlignBottomLabel: string;
      letterSpacingLabel: string;
      lineHeightLabel: string;
      textTransformLabel: string;
      textTransformNone: string;
      textTransformUppercase: string;
      textTransformLowercase: string;
      opacityLabel: string;
      widthLabel: string;
      heightLabel: string;
      xLabel: string;
      yLabel: string;
      rotationLabel: string;
    };
    image: {
      replaceLabel: string;
      useAsBackgroundLabel: string;
      uploadLabel: string;
      fitLabel: string;
      fitCover: string;
      fitContain: string;
      fitFill: string;
      opacityLabel: string;
      grayscaleLabel: string;
      brightnessLabel: string;
      contrastLabel: string;
      saturationLabel: string;
      resetFiltersLabel: string;
      xLabel: string;
      yLabel: string;
      widthLabel: string;
      heightLabel: string;
      rotationLabel: string;
    };
    shape: {
      fillLabel: string;
      strokeLabel: string;
      strokeWidthLabel: string;
      opacityLabel: string;
      xLabel: string;
      yLabel: string;
      widthLabel: string;
      heightLabel: string;
      rotationLabel: string;
    };
    background: {
      label: string;
      transparent: string;
      solid: string;
      gradient: string;
      image: string;
      gradientAngleLabel: string;
      addColorStopButton: string;
      removeColorStopButton: string;
      opacityLabel: string;
      fitLabel: string;
      fitCover: string;
      fitContain: string;
      fitOriginal: string;
      scaleLabel: string;
      rotationLabel: string;
      positionXLabel: string;
      positionYLabel: string;
      centerLabel: string;
      resetFrameLabel: string;
      convertToImageLabel: string;
      centerHint: string;
      resetHint: string;
      convertHint: string;
      layerSectionLabel: string;
      replaceImageLabel: string;
      imageImportHint: string;
      offCanvasHint: string;
      grayscaleLabel: string;
    };
    colorPicker: {
      customLabel: string;
      recentLabel: string;
      paletteLabel: string;
      brandColorsLabel: string;
      hexLabel: string;
    };
    layers: {
      title: string;
      emptyLabel: string;
      renameLabel: string;
      showLabel: string;
      hideLabel: string;
      lockLabel: string;
      unlockLabel: string;
      duplicateLabel: string;
      deleteLabel: string;
      moveUpLabel: string;
      moveDownLabel: string;
      bringToFrontLabel: string;
      coverBackgroundLabel: string;
      backCoverBackgroundLabel: string;
      roleBackBody: string;
      sendToBackLabel: string;
      untitledText: string;
      untitledImage: string;
      untitledShape: string;
      roleTitle: string;
      roleSubtitle: string;
      roleAuthor: string;
      roleBody: string;
      roleAuthorBio: string;
      backgroundImage: string;
      lineLabel: string;
      iconLabel: string;
      overlayLabel: string;
    };
    workspace: {
      elements: string;
      text: string;
      images: string;
      shapes: string;
      lines: string;
      icons: string;
      backgrounds: string;
      templates: string;
      viewAllTemplates: string;
      importCover: string;
      importBackCover: string;
      importCoverHint: string;
      importBackCoverHint: string;
      importCoverJsonHint: string;
      importBackCoverJsonHint: string;
      replaceImportedCoverConfirm: string;
      lowResImageWarning: string;
      lowResCoverWarning: string;
      templateLabel: string;
      selectTemplate: string;
      canvasLabel: string;
      backCanvasLabel: string;
      properties: string;
      layers: string;
      manageLayers: string;
      canvasOptions: string;
      alignObjects: string;
      emptyTitle: string;
      emptyHint: string;
      preview: string;
      backToEditor: string;
      save: string;
      fitToArea: string;
      zoomOut: string;
      zoomIn: string;
      layerCount: string;
      layerCountOne: string;
      moreOptions: string;
      drag: string;
      sectionSpacing: string;
      sectionAppearance: string;
      sectionLayering: string;
      groupLabel: string;
      ungroupLabel: string;
      distributeHorizontalLabel: string;
      distributeVerticalLabel: string;
      selectionCountLabel: string;
      flipHorizontalLabel: string;
      flipVerticalLabel: string;
      groupDefaultName: string;
      sectionArrange: string;
      sectionGroup: string;
      sectionPosition: string;
      basicModeLabel: string;
      professionalModeLabel: string;
      importEditableJson: string;
      exportEditableJson: string;
      exportPng: string;
      exportPngSuccess: string;
      exportPngError: string;
      jsonExported: string;
      jsonImportError: string;
      jsonImported: string;
      jsonImportPartialSave: string;
      preflightLabel: string;
      preflightDisclaimer: string;
      preflightClear: string;
    };
    origin: {
      promptTitle: string;
      useOriginalLabel: string;
      useOriginalDescription: string;
      editAsBaseLabel: string;
      editAsBaseDescription: string;
      createNewLabel: string;
      createNewDescription: string;
      chooseTemplateLabel: string;
      chooseTemplateDescription: string;
      createFromScratchLabel: string;
      createFromScratchDescription: string;
      rasterizingLabel: string;
      rasterizationError: string;
      continueWithoutChoiceLabel: string;
      resetToOriginalLabel: string;
      resetToOriginalConfirm: string;
      resetToTemplateConfirm: string;
      syncFromMetadataLabel: string;
      syncFromMetadataConfirm: string;
    };
    toolbar: {
      undoLabel: string;
      redoLabel: string;
      snappingLabel: string;
      safeAreaLabel: string;
      rulersLabel: string;
      bleedLabel: string;
      gridLabel: string;
      objectAlignmentLabel: string;
      objectAlignLeftLabel: string;
      objectAlignCenterHorizontalLabel: string;
      objectAlignRightLabel: string;
      objectAlignTopLabel: string;
      objectAlignCenterVerticalLabel: string;
      objectAlignBottomLabel: string;
      disableSnapHelp: string;
      zoomOutLabel: string;
      zoomInLabel: string;
      zoomFitLabel: string;
      closeLabel: string;
    };
    studio: {
      basicModeLabel: string;
      advancedModeLabel: string;
      mobileAdvancedNotice: string;
      backToBasicButton: string;
      savingLabel: string;
      savedLabel: string;
      saveErrorLabel: string;
      saveFinalButton: string;
      finalStatusLabel: string;
    };
  };
};

export const appMessages: Record<UiLocale, AppMessages> = {
  es: {
    shell: {
      brand: 'Anclora Talent',
      navLabel: 'Navegación principal',
      navDashboard: 'Dashboard',
      navNewProject: 'Nuevo proyecto',
      navCancel: 'Cancelar',
      navProjects: 'Mis proyectos',
      topbarEyebrow: 'App shell',
      topbarTitle: 'Workspace editorial personal',
      topbarSubtitle: 'Tus proyectos editoriales, en un solo lugar.',
      mobileMenuLabel: 'Abrir navegación',
      themeLabel: 'Tema',
      localeLabel: 'Idioma',
      themeDark: 'Dark',
      themeLight: 'Light',
      localeSpanish: 'ES',
      localeEnglish: 'EN',
      userMenuLabel: 'Cuenta',
      userMenuEyebrow: 'USUARIO TALENT',
      userMenuProfile: 'Perfil',
      userMenuSettings: 'Configuración',
      userMenuUnavailable: 'Próximamente',
      signOut: 'Cerrar sesión',
      signingOut: 'Cerrando sesión…',
    },
    settings: {
      eyebrow: 'CONFIGURACIÓN',
      title: 'Configuración de la cuenta',
      accessMethodsTitle: 'Métodos de acceso',
      accessMethodsDescription: 'Elige cómo entras en Talent. Tus proyectos pertenecen a tu cuenta y no cambian al vincular o desvincular un método.',
      identityLabel: 'Anclora Identity',
      identityLinked: 'Vinculado',
      identityNotLinked: 'No vinculado',
      linkedAs: 'Vinculado como',
      linkButton: 'Vincular Anclora Identity',
      linking: 'Conectando…',
      unlinkButton: 'Desvincular',
      unlinking: 'Desvinculando…',
      unlinkConfirm: '¿Desvincular Anclora Identity de esta cuenta? Seguirás entrando con tu contraseña local.',
      unavailable: 'Anclora Identity no está disponible en este entorno.',
      passwordLabel: 'Contraseña local',
      passwordSet: 'Establecida',
      passwordNotSet: 'No establecida',
      passwordHint: 'Tu cuenta no tiene contraseña: Anclora Identity es tu único método de acceso.',
      setPasswordLink: 'Establecer contraseña por correo',
      lastMethodTitle: 'Último método de acceso',
      lastMethod: 'No puedes desvincular Anclora Identity porque es tu único método de acceso. Establece primero una contraseña local.',
      linkedOk: 'Anclora Identity vinculado a tu cuenta.',
      unlinkedOk: 'Anclora Identity desvinculado.',
      errorTitle: 'Aviso de acceso',
      errors: {
        link_conflict: 'Esa cuenta de Anclora Identity ya está vinculada a otro usuario de Talent.',
        unlink: 'No se pudo completar la operación. Inténtalo de nuevo.',
        load: 'No se pudo cargar el estado de tus métodos de acceso.',
      },
    },
    auth: {
      email: 'Email',
      password: 'Contraseña',
      fullName: 'Nombre completo',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
      signIn: 'Iniciar sesión',
      signingIn: 'Iniciando sesión…',
      forgotPassword: '¿Olvidaste tu contraseña?',
      forgotPasswordTitle: 'Recupera tu contraseña',
      forgotPasswordDescription:
        'Introduce tu email y, si existe una cuenta, recibirás un enlace para restablecerla.',
      sendRecoveryEmail: 'Enviar enlace de recuperación',
      sendingRecoveryEmail: 'Enviando enlace…',
      recoveryRequestAccepted:
        'Si existe una cuenta con ese email, recibirás un enlace de recuperación. Revisa también spam.',
      recoveryUnavailable: 'La recuperación no está disponible ahora. Inténtalo más tarde.',
      recoveryRequestFailed: 'No se pudo procesar la solicitud. Inténtalo de nuevo.',
      backToSignIn: 'Volver a iniciar sesión',
      resetPasswordTitle: 'Crea una nueva contraseña',
      resetPasswordDescription: 'Elige una contraseña nueva para volver a acceder a tu cuenta.',
      newPassword: 'Nueva contraseña',
      confirmPassword: 'Repite la contraseña',
      resetPassword: 'Guardar nueva contraseña',
      resettingPassword: 'Guardando contraseña…',
      passwordResetSuccess: 'Contraseña actualizada. Ya puedes iniciar sesión.',
      passwordResetError: 'No se pudo actualizar la contraseña. Solicita un enlace nuevo.',
      invalidResetToken: 'Este enlace ha caducado o ya se ha utilizado.',
      passwordMismatch: 'Las contraseñas no coinciden.',
      noAccount: '¿No tienes cuenta?',
      signUp: 'Regístrate',
      createAccount: 'Crear cuenta',
      creatingAccount: 'Creando cuenta…',
      haveAccount: '¿Ya tienes cuenta?',
      passwordRequirements: 'Mínimo 8 caracteres, con al menos una letra y un número',
      socialAccess: 'Acceso social',
      google: 'Google',
      github: 'GitHub',
      socialComingSoon: 'Próximamente',
      identityContinue: 'Continuar con Anclora Identity',
      identityConnecting: 'Conectando…',
      identityNoticeTitle: 'Aviso de Anclora Identity',
      identityNoAccount: '¿Aún no tienes cuenta?',
      identityRegister: 'Crear cuenta',
      localAccess: 'Acceso local',
      identityErrors: {
        email_in_use: 'Ya existe una cuenta local con ese correo. Por seguridad no se vincula sola: entra con tu acceso local y vincula Anclora Identity desde Configuración → Métodos de acceso.',
        email_unverified: 'Verifica tu correo en Anclora Identity antes de acceder.',
        retry: 'La sesión de autenticación caducó o no es válida. Inténtalo de nuevo.',
        exchange: 'No se pudo completar el intercambio con Anclora Identity.',
        unavailable: 'Anclora Identity no está disponible en este momento.',
        link_conflict: 'Esa cuenta de Anclora Identity ya está vinculada a otro usuario de Talent.',
        link_session: 'Inicia sesión en Talent antes de vincular Anclora Identity.',
      },
      oauthCancelled: 'Has cancelado el acceso mediante {provider}.',
      oauthInvalidState: 'La solicitud de acceso mediante {provider} ha caducado o no es válida.',
      oauthError: 'No se ha podido completar el acceso mediante {provider}.',
      legalPrefix: 'Al continuar, aceptas los',
      terms: 'Términos del servicio',
      legalMiddle: 'y la',
      privacy: 'Política de privacidad',
      legalSuffix: 'de Anclora Talent.',
      error: 'Email o contraseña incorrectos',
      emailInUse: 'Ya existe una cuenta con este email',
      invalidEmail: 'Introduce un email válido.',
      invalidPassword: 'Usa al menos 8 caracteres, una letra y un número.',
      invalidFullName: 'Introduce tu nombre completo.',
      registerError: 'No se pudo crear la cuenta. Inténtalo de nuevo.',
    },
    editor: {
      deviceMobile: 'Vista móvil',
      deviceTablet: 'Vista tablet',
      deviceDesktop: 'Vista escritorio',
      singlePageMode: 'Modo de una página',
      doublePageMode: 'Modo de dos páginas',
      doublePageModeUnavailable: 'El modo de dos páginas no está disponible en una pantalla estrecha',
      inlineUnavailable: 'Coloca el cursor dentro de una palabra o selecciona texto',
      blockUnavailable: 'Coloca el cursor en un párrafo con texto o selecciona texto',
      fontFamily: 'Familia tipográfica',
      fontSearch: 'Buscar fuente…',
      fontSize: 'Tamaño de fuente',
      textColor: 'Color del texto',
      colorDefault: 'Por defecto',
      bold: 'Negrita',
      italic: 'Cursiva',
      strike: 'Tachado',
      alignLeft: 'Alinear a la izquierda',
      alignCenter: 'Centrar',
      alignRight: 'Alinear a la derecha',
      alignJustify: 'Justificar',
      bulletList: 'Lista con viñetas',
      orderedList: 'Lista numerada',
      insertImage: 'Insertar imagen (haz clic para elegir un archivo o pegar una URL)',
      insertPageBreak: 'Insertar Salto de Página (Ctrl+Shift+Enter)',
      removePageBreak: 'Eliminar el primer salto de página por debajo del cursor',
      undo: 'Deshacer',
      redo: 'Rehacer',
      placeholder: 'Empieza a escribir tu obra maestra…',
      bulletDisc: 'Punto sólido',
      bulletCircle: 'Círculo',
      bulletSquare: 'Cuadrado',
      bulletDiamond: 'Diamante',
      bulletArrow: 'Flecha',
      bulletCheck: 'Marca de verificación',
      chapterPrevious: 'Capítulo anterior (Ctrl+←)',
      chapterNext: 'Siguiente capítulo (Ctrl+→)',
      pagePrevious: 'Página anterior (Alt+↑ o Page Up)',
      pageNext: 'Siguiente página (Alt+↓ o Page Down)',
      zoomOut: 'Reducir zoom',
      zoomIn: 'Aumentar zoom',
      closeEditor: 'Cerrar editor (Esc)',
      saved: 'Guardado',
      close: 'Cerrar',
      cancel: 'Cancelar',
      saving: 'Guardando…',
      save: 'Guardar',
      unsavedChanges: 'Tienes cambios sin guardar.\n\n¿Deseas guardarlos antes de cerrar?',
    },
    landing: {
      eyebrow: 'Anclora Talent',
      headline: 'Convierte tu manuscrito en un libro listo para publicar.',
      subheadline:
        'Escribe o importa, maqueta, diseña la cubierta y exporta a PDF, EPUB o DOCX desde un único estudio editorial.',
      heroTrust: '100% tus derechos · Sin tarjeta de crédito · Exportación en PDF, EPUB y Word',
      heroSecondaryCta: 'Ver flujo editorial',
      heroCollageCoverLabel: 'Estudio de cubierta',
      heroCollageEditorLabel: 'Editor de capítulos',
      heroCollageSpreadLabel: 'Contraportada & pliego',
      nav: {
        features: 'Características',
        studio: 'Estudio',
        showcase: 'Vitrina',
        useCases: 'Audiencias',
        pricing: 'Acceso',
        faq: 'Preguntas',
        signIn: 'Iniciar sesión',
        signUp: 'Crear cuenta',
        dashboard: 'Ir al dashboard',
        toggleTheme: 'Cambiar tema',
        toggleLocale: 'Cambiar idioma',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
      },
      productStory: {
        eyebrow: 'Flujo Editorial Unificado',
        title: 'De manuscrito a libro terminado en un solo lugar',
        description:
          'Sin herramientas dispersas: redacción con tipografía viva, lectura en doble pliego y diseño de cubierta integrado.',
        frontLabel: 'Portada',
        backLabel: 'Contraportada',
        viewLabel: 'Vista:',
        moments: [
          {
            id: 'editor',
            badge: '01 · Escritura & Tipografía',
            title: 'Taller de edición con tipografía viva',
            description:
              'Escribe o importa tu manuscrito con detección inteligente de capítulos. Controla familias tipográficas, jerarquías y márgenes nobles en tiempo real.',
            pills: [
              'Capítulos dinámicos',
              'Jerarquía de texto',
              'Márgenes proporcionados',
              'Edición rica y limpia',
            ],
            imageDark: '/landing/features/editor-preview-dark.png',
            imageLight: '/landing/features/editor-preview-light.png',
            altDark:
              'Editor de capítulos en Anclora Talent mostrando Capítulo I de Atlas de la Memoria (tema oscuro)',
            altLight:
              'Editor de capítulos en Anclora Talent mostrando Capítulo I de Atlas de la Memoria (tema claro)',
          },
          {
            id: 'spread',
            badge: '02 · Doble Pliego Real',
            title: 'Inspección de pliego físico antes de imprenta',
            description:
              'Experimenta el ritmo de lectura del libro físico con vista enfrentada de páginas. Foliado automático, proporción de blancos y ajuste visual sin sorpresas.',
            pills: [
              'Doble pliego abierto',
              'Foliado automático',
              'Ajuste visual de márgenes',
              'Inspección de lectura',
            ],
            imageDark: '/landing/features/preview-spread-dark.png',
            imageLight: '/landing/features/preview-spread-light.png',
            altDark:
              'Visor de doble pliego abierto de Atlas de la Memoria (tema oscuro)',
            altLight:
              'Visor de doble pliego abierto de Atlas de la Memoria (tema claro)',
          },
          {
            id: 'cover',
            badge: '03 · Estudio de Cubierta',
            title: 'Diseño integral de portada y contraportada',
            description:
              'Lienzo editorial para componer la portada y contraportada de tu libro. Integra arte en alta resolución, calibra la tipografía y prepara el archivo final para distribución.',
            pills: [
              'Lienzo frontal y dorso',
              'Tipografía editorial',
              'Alta resolución',
              'Exportación multiformato',
            ],
            imageDark: '/landing/features/cover-studio-dark.png',
            imageLight: '/landing/features/cover-studio-light.png',
            altDark:
              'Estudio de portada de Atlas de la Memoria en Anclora Talent (tema oscuro)',
            altLight:
              'Estudio de portada de Atlas de la Memoria en Anclora Talent (tema claro)',
            backImageDark: '/landing/features/cover-studio-back-dark.png',
            backImageLight: '/landing/features/cover-studio-back-light.png',
            backAltDark:
              'Estudio de contraportada de Atlas de la Memoria en Anclora Talent (tema oscuro)',
            backAltLight:
              'Estudio de contraportada de Atlas de la Memoria en Anclora Talent (tema claro)',
            hasBackCoverToggle: true,
          },
        ],
      },
      useCasesEyebrow: 'Para Quién es Anclora Talent',
      useCasesTitle: 'Diseñado para quienes respetan el valor de la palabra impresa',
      useCasesDescription:
        'Sea cual sea la escala de tu proyecto editorial, cuentas con la infraestructura adecuada.',
      useCases: [
        {
          title: 'Autores Independientes',
          role: 'Publicación Autónoma',
          description:
            'Toma el control absoluto de tu obra sin ceder derechos ni depender de costosos servicios de maquetación externa.',
          points: [
            'Autonomía creativa total',
            'Exportación directa a imprentas y tiendas',
            'Sin comisiones sobre tus ventas',
          ],
        },
        {
          title: 'Editoriales Independientes',
          role: 'Sellos & Talleres',
          description:
            'Optimiza la producción de tu catálogo con estándares rigurosos de diseño y tiempos de entrega reducidos.',
          points: [
            'Flujo de trabajo estructurado por capítulos',
            'Plantillas coherentes para colecciones',
            'Exportaciones estandarizadas',
          ],
        },
        {
          title: 'Equipos Corporativos y Docentes',
          role: 'Publicación Técnica',
          description:
            'Convierte informes extensos, manuales o memorias anuales en documentos editoriales de distinción.',
          points: [
            'Documentos de alto impacto visual',
            'Exportación lista para distribución interna o pública',
            'Importación directa de manuscritos Word',
          ],
        },
      ],
      pricingEyebrow: 'Acceso Transparente',
      pricingTitle: 'Comienza a publicar hoy mismo',
      pricingDescription:
        'Acceso completo a las herramientas esenciales de composición y exportación durante la fase de lanzamiento.',
      pricingPlanName: 'Plan Creador',
      pricingPrice: 'Gratis',
      pricingCadence: 'durante la fase actual',
      pricingFeaturesTitle: 'Todo lo que necesitas para tu libro:',
      pricingCta: 'Crear cuenta gratuita',
      pricingFootnote:
        'Sin tarjeta de crédito. Sin permanencia. Conservas el 100% de tus derechos de autor.',
      pricingFeatures: [
        'Proyectos editoriales ilimitados',
        'Exportación limpia a PDF, EPUB, DOCX y HTML',
        'Estudio de diseño de portada y contraportada',
        '100% tus derechos de autor, sin marcas ni bloqueos',
      ],
      faqEyebrow: 'Preguntas Frecuentes',
      faqTitle: 'Todo lo que necesitas saber antes de empezar',
      faqDescription:
        'Respuestas claras sobre propiedad, formatos, importación y el flujo de trabajo en Anclora Talent.',
      faqItems: [
        {
          question: '¿Conservo los derechos de autor de mis obras?',
          answer:
            'Absolutamente sí. En Anclora Talent no retenemos derechos de autor, derechos comerciales ni regalías sobre tus textos o diseños. Todo lo que creas te pertenece íntegramente.',
        },
        {
          question: '¿En qué formatos puedo exportar mis libros?',
          answer:
            'Puedes exportar en PDF de alta resolución preparado para imprenta, EPUB 3 estándar para lectores electrónicos (Kindle, Kobo, Apple Books), Microsoft Word DOCX y HTML limpio sin estilos redundantes.',
        },
        {
          question: '¿Puedo importar manuscritos que ya he escrito en Word?',
          answer:
            'Sí. Anclora Talent permite importar archivos DOCX y PDF con reconocimiento inteligente de capítulos, manteniendo la estructura limpia y lista para componer.',
        },
        {
          question: '¿Cómo funciona el estudio de diseño de cubiertas?',
          answer:
            'Dispones de un lienzo de diseño integrado con precisión milimétrica para componer portadas y contraportadas, posicionar tipografías y ordenar arte sin necesidad de software externo.',
        },
        {
          question: '¿Tiene algún coste registrarse o exportar archivos?',
          answer:
            'Durante la fase actual, registrarte en el Plan Creador es completamente gratuito, no requiere tarjeta de crédito e incluye exportaciones completas sin marcas de agua.',
        },
      ],
      finalEyebrow: 'Comienza tu Libro',
      finalTitle: 'Lleva tu manuscrito al estándar editorial que merece.',
      finalNote:
        'Empieza con una cuenta propia, crea tu primer proyecto y trabaja con una base que ya transmite claridad, consistencia y salida real.',
      finalCtaButton: 'Crear cuenta gratis',
      finalCtaSecondary: 'Iniciar sesión',
    },
    dashboard: {
      workspaceCount: '{count} proyectos',
      workspaceEmptyTitle: 'Tu próxima historia empieza aquí',
      workspaceEmptyDescription: 'Crea un proyecto para dar forma a tu próxima publicación.',
      workspaceNoResults: 'No hay proyectos coincidentes',
      workspaceNoResultsDescription: 'Prueba otra búsqueda o cambia el filtro de estado.',
      workspaceError: 'No se han podido cargar los proyectos',
      workspaceErrorDescription: 'Inténtalo de nuevo en unos instantes.',
      workspaceRetry: 'Reintentar',
      workspaceLoading: 'Cargando proyectos',
      workspaceGrid: 'Vista de cuadrícula',
      workspaceList: 'Vista de lista',
      workspaceActivity: 'Actividad reciente',
      workspaceUpdated: 'Proyecto actualizado',
      workspaceViewAll: 'Ver todo',
      workspaceNoActivity: 'Las últimas ediciones aparecerán aquí.',
      workspaceQuote: 'Las buenas ideas también necesitan un lugar.',
      workspaceManuscript: 'Proyecto editorial',
      workspaceLastEdited: 'Última edición',
      eyebrow: 'Dashboard',
      title: 'Tus proyectos editoriales, en un solo lugar.',
      activeProjectsOne: '{count} proyecto activo',
      activeProjectsMany: '{count} proyectos activos',
      createProject: 'Crear nuevo proyecto',
      sectionEyebrow: 'Mis proyectos',
      sectionTitle: 'Base editorial individual',
      sectionNewProject: 'Nuevo proyecto',
      loadMore: 'Cargar más',
      projectsModalTitle: 'Mis proyectos',
      projectsModalClose: 'Cerrar',
      projectsModalCountOne: '{count} proyecto activo',
      projectsModalCountMany: '{count} proyectos activos',
      projectsTableTitle: 'Título',
      projectsTableSubtitle: 'Subtítulo',
      projectsTableAuthor: 'Autor',
      projectsTableCreated: 'Creado',
      projectsTableUpdated: 'Actualizado',
      projectsTablePages: 'Páginas',
      projectsTableChapters: 'Capítulos',
      projectsTableStatus: 'Estado',
      projectsTableActions: 'Acciones',
      projectsTableEmptyTitle: 'Todavía no hay proyectos.',
      projectsTableEmptyDescription: 'Crea el primero desde el panel para verlo aquí.',
      projectsTablePageStatus: 'Página {page} de {total}',
      projectsTablePrevious: 'Anterior',
      projectsTableNext: 'Siguiente',
      projectsStatusDraft: 'Borrador',
      projectsStatusActive: 'Activo',
      projectsSearchLabel: 'Buscar proyectos',
      projectsSearchPlaceholder: 'Título, autor o documento',
      projectsSearchClear: 'Limpiar búsqueda',
      projectsSortLabel: 'Ordenar por',
      projectsSortRecent: 'Más recientes',
      projectsSortOldest: 'Más antiguos',
      projectsSortTitle: 'Título',
      projectsStatusFilterLabel: 'Filtrar por estado',
      projectsStatusFilterAll: 'Todos los estados',
      projectsResultCount: '{count} resultados',
      projectsDuplicateTitle: 'Título duplicado ·',
      emptyEyebrow: 'Estado inicial',
      emptyFallbackEyebrow: 'Modo degradado',
      emptyTitle: 'Aún no hay proyectos, pero el workspace ya está listo para abrir el primero.',
      emptyFallbackTitle: 'El dashboard sigue accesible aunque la lectura de proyectos haya fallado.',
      emptyDescription:
        'La experiencia premium no empieza cuando ya hay contenido. Empieza cuando el sistema te invita a crear con claridad desde el minuto uno.',
      emptyFallbackDescription:
        'Puedes seguir creando un proyecto nuevo mientras se recupera la capa de datos. Esto evita que la navegación principal termine en error 500.',
      emptyAction: 'Crear el primer proyecto',
    },
    project: {
      newEyebrow: 'Proyecto nuevo',
      newBack: 'Volver al Dashboard',
      newTitle: 'Crea el contenedor editorial base',
      newDescription:
        'Al crear el proyecto se generan el documento y la portada para que empieces a trabajar desde el primer minuto sobre tu contenido.',
      createFormEyebrow: 'Nuevo proyecto',
      createFormTitle: 'Crear proyecto',
      createFormDescription:
        'Configura los elementos base de tu libro. Podrás ajustar estos datos más adelante.',
      titleLabel: 'Título del proyecto',
      titlePlaceholder: 'Ej. Manual de marca editorial 2026',
      sourceDocumentLabel: 'Documento base opcional',
      sourceDocumentHint:
        'Usa un manuscrito `.docx` o `.doc`. El `.docx` conserva mejor la estructura; el `.doc` se normaliza con fidelidad de texto y estructura básica.',
      documentModeLabel: '¿Qué quieres hacer con este PDF?',
      documentModeFixedPdfTitle: 'Conservar PDF original',
      documentModeFixedPdfDesc:
        'El PDF ya está diseñado y maquetado. Talent conservará exactamente sus páginas, portada, tipografías, imágenes, índice y composición.',
      documentModeFixedPdfRecommended: 'Recomendado',
      documentModeEditableTitle: 'Convertir a documento editable',
      documentModeEditableDesc:
        'Talent extraerá el contenido y lo convertirá a un proyecto editable. La maquetación original puede cambiar.',
      fixedPdfIncludedBadge: 'Incluido en el PDF original',
      fixedPdfIncludedStepBody:
        'Este paso ya está resuelto en tu PDF original y no necesita edición en Talent.',
      fixedPdfPreviewLoading: 'Cargando el PDF original…',
      fixedPdfPreviewError: 'No se pudo cargar el PDF original.',
      fixedPdfExportLabel: 'Descargar PDF original',
      fixedPdfCompositionNotApplicable: 'No aplicable: este PDF conserva su composición original.',
      fixedPdfDocxUnavailable: 'Requiere copia editable',
      fixedPdfEpubUnavailable: 'Requiere copia editable',
      fixedPdfHtmlUnavailable: 'Requiere copia editable',
      fixedPdfMarkdownUnavailable: 'Requiere copia editable',
      createEditableCopyButton: 'Crear copia editable',
      fixedPdfStorageErrorTitle: 'No se ha podido conservar el PDF original.',
      fixedPdfStorageErrorBody:
        'El proyecto no se ha creado para evitar modificar su diseño. Inténtalo de nuevo.',
      importSizeLimitTitle: 'Límite de tamaño del documento',
      importSizeLimitDescription:
        'El tamaño máximo permitido es de 50 MB. Los archivos que excedan este límite no podrán importarse.',
      importDropTitle: 'Arrastra tu documento aquí',
      importDropHint: 'O haz clic para seleccionar un archivo compatible.',
      importStructureHint: 'El proyecto se creará con esta estructura y podrás ajustar lo mínimo desde el editor.',
      importChooseAnother: 'Haz clic para seleccionar otro archivo',
      importLocalFallbackWarning:
        'El servidor no pudo analizar el archivo en este intento, así que se hizo una lectura local de emergencia del DOCX. Puedes crear el proyecto igualmente.',
      createOptionalManuscriptLabel: 'Manuscrito (opcional)',
      createOptionalManuscriptHint: 'Sube tu documento si ya lo tienes; si no, puedes empezar en blanco.',
      createOptionalStructureLabel: 'Referencia de estructura (opcional)',
      newProjectBaseDocumentTitle: 'Documento base',
      newProjectBaseDocumentDescription: 'Tu contenido y estructura.',
      newProjectEditorialStyleTitle: 'Estilo editorial',
      newProjectEditorialStyleDescription: 'Define cómo quieres que se vea tu contenido.',
      newProjectStyleNone: 'Sin referencia',
      newProjectStyleNoneDescription: 'Usa la configuración y plantilla del proyecto.',
      newProjectStyleTalent: 'Estilo de Talent',
      newProjectStyleTalentDescription: 'Sistemas editoriales preparados por Talent.',
      newProjectStyleTalentUnavailable: 'Los estilos de Talent estarán disponibles próximamente.',
      newProjectStyleSaved: 'Mis estilos editoriales',
      newProjectStyleSavedDescription: 'Reutiliza un perfil editorial guardado.',
      newProjectStyleReference: 'Crear desde un documento de referencia',
      newProjectStyleReferenceDescription: 'Analiza su diseño y composición, sin copiar contenido.',
      newProjectSavedStylesEmpty: 'Todavía no tienes estilos editoriales guardados.',
      newProjectCreateFromDocument: 'Crear desde un documento',
      newProjectReferenceTitle: 'Documento de referencia',
      newProjectReferenceDescription: 'Analizaremos tipografías, jerarquías, espaciado, márgenes y reglas de composición.',
      newProjectReferenceAnalyse: 'Analizar documento',
      newProjectReferenceAnalysing: 'Analizando documento de referencia…',
      newProjectReferenceSelected: 'Documento seleccionado',
      newProjectReferenceChange: 'Cambiar',
      newProjectReferenceRemove: 'Eliminar',
      newProjectReferenceAnalyseError: 'No hemos podido analizar este documento. Elige otro archivo o inténtalo de nuevo.',
      newProjectReferenceWhatWeAnalyse: 'Analizaremos: tipografías · jerarquías · tamaños · espaciado · márgenes · aperturas · cabeceras y pies · paleta.',
      newProjectReferenceWhatWeDoNotCopy: 'No copiaremos: contenido · texto · número de capítulos · estructura narrativa.',
      newProjectReferenceProfileDetected: 'Perfil editorial detectado',
      newProjectReferenceSave: 'Guardar en Mis estilos editoriales',
      newProjectReferenceSaveName: 'Nombre del estilo',
      newProjectReferenceSaved: 'Estilo guardado',
      newProjectBrandTitle: 'Identidad de marca',
      newProjectBrandDescription: 'Aplica colores, logotipo y reglas visuales de tu marca.',
      newProjectStep1Title: 'Proyecto',
      newProjectStep1Description: 'Define el nombre de tu nuevo proyecto editorial.',
      newProjectSummaryEyebrow: 'Resumen',
      newProjectSummaryTitle: 'Resumen del proyecto',
      newProjectSummaryDescription: 'Revisa la configuración antes de abrir el editor.',
      newProjectSummaryDocument: 'Documento',
      newProjectSummaryTemplate: 'Plantilla',
      newProjectSummaryStyle: 'Estilo',
      newProjectSummaryBrand: 'Marca',
      newProjectSummaryReady: 'Listo para crear',
      newProjectNoBrand: 'Sin manual de marca',
      brandManualLabel: 'Manual de marca PDF (opcional)',
      brandManualHint:
        'Adjunta sólo un PDF de identidad de marca. Los manuscritos DOC/DOCX van en Documento base; si la extracción falla, el proyecto se crea igualmente.',
      brandManualAnalyzing: 'Analizando manual de identidad…',
      brandManualReady: 'Identidad de marca analizada y lista',
      brandManualError: 'No se pudo analizar el manual de marca',
      brandManualRemove: 'Quitar manual',
      brandComingSoonLabel: 'Próximamente',
      brandComingSoonDescription: 'La identidad de marca está temporalmente desactivada. Tus datos existentes se conservan y volverán a estar disponibles cuando se reactive.',
      createProjectPreprocessingBlocked: 'Procesando documentos antes de crear el proyecto…',
      createProjectHint:
        'Guardaremos el progreso al crear el proyecto y abriremos el editor con tu contenido.',
      createProjectAction: 'Crear proyecto y abrir editor',
      templateSelectorEyebrow: 'Plantilla de producto',
      templateSelectorTitle: 'Elige la estructura inicial',
      templateSelectorDescription:
        'Cada plantilla siembra capítulos guía y reglas de composición. La marca se aplica después, por separado.',
      templateSelectorSelected: 'Seleccionada',
      templateSelectorSelect: 'Seleccionar',
      productTemplates: {
        standardBook: {
          name: 'Libro estándar',
          description:
            'Portadilla, legal, prólogo, capítulos y epílogo: el esqueleto completo de un libro listo para escribir desde el minuto uno.',
        },
        technicalManual: {
          name: 'Manual técnico',
          description:
            'Secciones numeradas, referencia y apéndices, con reglas que protegen el código y las listas largas en cada página.',
        },
        leadMagnet: {
          name: 'Guía / lead magnet',
          description:
            'Secciones cortas y un cierre con CTA: una guía que se lee de un tirón y convierte lectores en leads.',
        },
        modularCourse: {
          name: 'Curso modular',
          description:
            'Módulos con lecciones y recursos ya ordenados para convertir tu método en un producto formativo publicable.',
        },
        bundle: {
          name: 'Bundle',
          description:
            'Un documento con partes agrupadas para empaquetar libro, workbook y recursos en un solo producto.',
        },
      },
      cardPremium: 'Premium',
      cardUpdated: 'Actualizado',
      cardOpenEditor: 'Abrir editor',
      cardPreview: 'Preview',
      cardDelete: 'Eliminar',
      cardDeleteConfirm: '¿Seguro que quieres eliminar "{title}"? Esta acción no se puede deshacer.',
      cardActionsMenu: 'Acciones del proyecto',
      editorEyebrow: 'Editor',
      editorOpenPreview: 'Abrir preview',
      editorOpenCover: 'Diseñar portada',
      editorMetaEyebrow: 'Metadatos',
      editorLiveEyebrow: 'Documento vivo',
      editorLiveDescription:
        'La edición persiste sobre el documento canónico. El preview lee exactamente este mismo contenido.',
      editorTitleLabel: 'Título',
      editorSubtitleLabel: 'Subtítulo',
      editorAuthorLabel: 'Autor',
      editorChapterLabel: 'Título del capítulo',
      contentPrimaryEyebrow: 'Siguiente acción',
      contentPrimaryTitle: 'Empieza por escribir',
      contentPrimaryDescription: 'Abre tus capítulos para trabajar sobre el manuscrito. Las reglas, metadatos y publicación siguen disponibles cuando los necesites.',
      contentPrimaryAction: 'Abrir capítulos',
      contentAdvancedSummary: 'Metadatos, composición y publicación avanzada',
      chapterActionEdit: 'Editar capítulo',
      chapterActionMoveUp: 'Mover capítulo arriba',
      chapterActionMoveDown: 'Mover capítulo abajo',
      chapterActionDelete: 'Eliminar capítulo',
      saveChanges: 'Guardar cambios',
      previewEyebrow: 'Preview',
      previewTitle: 'Validación de lectura y portada',
      previewBackToEditor: 'Volver al editor',
      previewOpenCover: 'Abrir cover studio',
      previewCanvasEyebrow: 'Preview editorial',
      previewCoverEyebrow: 'Portada actual',
      editorialMapTitle: 'Mapa editorial',
      editorialMapDescription: 'Compara la estructura detectada del documento, los capítulos actuales y el reparto de páginas del preview.',
      editorialMapOriginalColumn: 'Documento detectado',
      editorialMapChaptersColumn: 'Capítulos actuales',
      editorialMapPagesColumn: 'Páginas del preview',
      editorialMapGeneratedMeta: 'Índice generado automáticamente',
      editorialMapInferredMeta: 'Bloque inferido durante la importación',
      editorialMapAddedMeta: 'Añadido tras la importación',
      editorialMapRemovedMeta: 'Detectado en el original, ya no está en los capítulos',
      editorialMapMergedMeta: 'Fusionado dentro de un capítulo',
      coverEyebrow: 'Cover studio',
      coverTitle: 'Diseña y guarda la portada del proyecto',
      coverBackEditor: 'Editor',
      coverBackPreview: 'Preview',
      coverFormEyebrow: 'Portada persistente',
      coverTitleLabel: 'Título',
      coverDefaultTitle: 'Título del proyecto',
      coverSubtitleLabel: 'Subtítulo',
      coverAuthorLabel: 'Autor',
      coverPaletteLabel: 'Paleta',
      coverBackgroundLabel: 'Imagen de fondo',
      coverOpacityLabel: 'Opacidad de imagen',
      coverAdvancedSyncNotice:
        'Existe una portada avanzada asociada. Si guardas cambios aquí en título, subtítulo o autor, ese contenido también se actualizará en el editor avanzado, manteniendo su estilo actual: color, tamaño, espaciado y demás ajustes visuales.',
      backCoverAdvancedSyncNotice:
        'Existe una contraportada avanzada asociada. Si guardas cambios aquí en título, texto o biografía, ese contenido también se actualizará en el editor avanzado, manteniendo su estilo actual: color, tamaño, espaciado y demás ajustes visuales.',
      coverSave: 'Guardar portada',
      coverNoImage: 'Sin imagen subida',
      paletteObsidian: 'Obsidian',
      paletteTeal: 'Teal',
      paletteSand: 'Sand',
      importAnalyzing: 'Analizando documento...',
      importReady: 'Listo para importar',
      importOcrAppliedLabel: 'PDF escaneado: texto reconocido mediante OCR. Modo declarado:',
      importOcrBadgeLocal: 'Procesado en tu dispositivo',
      importOcrBadgeService: 'Procesado en la nube privada de Anclora',
      importOcrBadgeBrowser: 'Procesado en tu navegador',
      importChaptersDetected: '{count} capítulos detectados',
      importChapterDetected: '1 capítulo detectado',
      importStructureDetected: 'Estructura detectada',
      importTitleDetected: 'Título detectado',
      importAuthorDetected: 'Autor detectado',
      importConfidenceHigh: 'Confianza alta',
      importConfidenceMedium: 'Confianza media',
      importConfidenceLow: 'Confianza baja',
      importManuscriptTypeLabel: 'Tipo de manuscrito',
      importManuscriptTypeEssay: 'Ensayo',
      importManuscriptTypeGuide: 'Guía práctica',
      importManuscriptTypeNovel: 'Novela',
      importManuscriptTypeNonFiction: 'No ficción',
      importWarningsLabel: 'Revisión recomendada',
      importParseWarning:
        'No se pudo analizar el contenido del documento. El proyecto se creará vacío para que puedas empezar desde cero.',
      importChapterPreviewLabel: 'Estructura detectada',
      importErrorGeneric: 'No se pudo analizar el documento',
      importLegacyDocConversionError: 'No se pudo convertir el documento Word antiguo (.doc). No se ha creado ningún proyecto vacío. Guarda el archivo como .docx e inténtalo de nuevo.',
      importFileTooLarge: 'El archivo es demasiado grande (máx. 50 MB)',
      importFormatUnsupported: 'Formato no compatible',
      chapterSyncPageNumbers: 'Actualizar numeración',
      chapterSyncPageNumbersTitle: 'Recalcular la numeración del índice y de los pies de página',
      chapterSyncPageNumbersHelper:
        'Sincroniza el índice y los pies de página con la maquetación actual del preview.',
      chapterSyncPageNumbersDone: 'Índice y numeración sincronizados.',
      chapterSyncPageNumbersMissingIndex: 'No se encontró un capítulo Índice para sincronizar.',
      coverOpenBackCover: 'Contraportada',
      advancedCoverEyebrow: 'Distribución',
      advancedCoverLayoutLabel: 'Distribución',
      advancedCoverFontLabel: 'Tipografía',
      advancedCoverAccentLabel: 'Color de acento',
      backCoverEyebrow: 'Contraportada',
      backCoverTitle: 'Diseña la contraportada del proyecto',
      backCoverFormEyebrow: 'Contraportada persistente',
      backCoverTitleLabel: 'Título del autor',
      backCoverBodyLabel: 'Texto de contraportada',
      backCoverBodyPlaceholder: 'Resumen o blurb del proyecto...',
      backCoverAuthorBioLabel: 'Biografía del autor',
      backCoverSave: 'Guardar contraportada',
      backCoverBackToCover: 'Portada',
      previewExportButton: 'Exportar HTML',
      previewExportFilename: 'proyecto',
      previewExportPdfButton: 'Exportar PDF',
      previewExportDocxButton: 'Exportar Word (.docx)',
      previewExportEpubButton: 'Exportar EPUB (.epub)',
      previewExportMarkdownButton: 'Exportar Markdown (.md)',
      coverRenderImage: 'Generar imagen',
      coverRenderImageDone: 'Imagen guardada',
      coverRenderedImageLabel: 'Imagen renderizada',
      coverSwitchToAdvanced: 'Editor Avanzado',
      coverSwitchToBasic: 'Editor Básico',
      coverStudioEyebrow: 'Estudio de cubierta',
      coverStudioSimpleSummary: 'Parte de una plantilla y ajusta el contenido guiado. Lo que ves es lo que se exporta.',
      coverStudioAdvancedSummary: 'Mueve y edita cada capa de texto directamente sobre el lienzo.',
      coverStudioCanvasLabel: 'Lienzo',
      coverStudioTemplateLabel: 'Plantilla',
      coverStudioFieldsLegend: 'Contenido',
      coverStudioInspectorEmpty: 'Haz clic en un texto del lienzo para editarlo.',
      coverStudioContentLabel: 'Contenido',
      coverFieldResync: 'Sincronizar con metadatos',
      coverStudioAlignLabel: 'Alineación y estilo',
      coverStudioAlignLeft: 'Alinear a la izquierda',
      coverStudioAlignCenter: 'Centrar',
      coverStudioAlignRight: 'Alinear a la derecha',
      coverStudioAlignJustify: 'Justificar',
      coverStudioBold: 'Negrita',
      coverStudioItalic: 'Cursiva',
      coverStudioFontSizeLabel: 'Tamaño',
      coverStudioLineHeightLabel: 'Interlineado',
      coverStudioCharSpacingLabel: 'Espaciado letras',
      coverStudioColorLabel: 'Color',
      coverStudioVisibilityLabel: 'Visibilidad',
      coverStudioSaveDesign: 'Guardar Diseño Final',
      coverStudioSaved: 'Guardado',
      stepContent: 'Contenido',
      stepChapters: 'Capítulos',
      stepTemplate: 'Plantilla',
      stepCover: 'Portada',
      stepBackCover: 'Contraportada',
      stepPreview: 'Vista previa',
      stepCollaborate: 'Colaborar',
      stepAI: 'Asistente IA',
      stepExport: 'Exportar',
      stepContentDesc: 'Escribe y estructura el contenido principal de tu publicación.',
      stepChaptersDesc: 'Organiza los capítulos y la jerarquía de tu documento.',
      stepTemplateDesc: 'Selecciona una identidad visual premium para tu libro.',
      stepCoverDesc: 'Diseña una portada impactante con imágenes y paletas personalizadas.',
      stepBackCoverDesc: 'Configura la contraportada y la biografía del autor.',
      stepPreviewDesc: 'Valida la experiencia de lectura final en diferentes dispositivos.',
      stepCollaborateDesc: 'Gestiona el acceso de tu equipo y revisores al proyecto.',
      stepAIDesc: 'Potencia tu contenido con sugerencias inteligentes de IA.',
      stepExportDesc: 'Publica y descarga tu obra en múltiples formatos profesionales.',
      rulesPanelEyebrow: 'Composición',
      rulesPanelTitle: 'Reglas del documento',
      rulesPanelDescription: 'Controla cómo el motor compone la paginación: bloques indivisibles, encabezados huérfanos, viudas y numeración.',
      rulesPresetLabel: 'Preset',
      rulesPresetDefault: 'Empezar con buen pie',
      rulesPresetPrint: 'Maquetación print sin sustos',
      rulesPresetDigital: 'Publicar sin rechazos',
      rulesPresetDefaultDesc: 'Reglas equilibradas, listas para editar y publicar sin ajustes.',
      rulesPresetPrintDesc: 'Capítulos en página impar y saltos de página listos para imprenta.',
      rulesPresetDigitalDesc: 'Paginación fluida pensada para la lectura en pantalla.',
      rulesKeepTable: 'No dividir tablas',
      rulesTableFillGap: 'Hueco al saltar una tabla',
      rulesFillGapLeaveSpace: 'Dejar espacio',
      rulesFillGapNextFloat: 'Rellenar con el párrafo siguiente',
      rulesKeepList: 'No dividir listas de ≤ N ítems',
      rulesKeepCode: 'No dividir bloques de código',
      rulesKeepQuote: 'No dividir citas',
      rulesKeepCallout: 'No dividir avisos (callouts)',
      rulesKeepImageCaption: 'No separar imagen de su pie',
      rulesKeepWithNext: 'Los encabezados viajan con el contenido siguiente',
      rulesMinLinesAfter: 'Líneas mínimas tras un encabezado',
      rulesWidowsOrphans: 'Líneas mínimas viudas/huérfanas',
      rulesChapterOddPage: 'Capítulos en página impar (recto)',
      rulesPageBreakBeforeChapter: 'Salto de página antes de cada capítulo',
      rulesRestartFigures: 'Renumerar figuras por capítulo',
      rulesRestartTables: 'Renumerar tablas por capítulo',
      rulesPageNumberFormat: 'Formato de número de página',
      rulesFormatDecimal: 'Decimal (1, 2, 3)',
      rulesFormatLowerRoman: 'Romano minúsculas (i, ii, iii)',
      rulesFormatUpperRoman: 'Romano mayúsculas (I, II, III)',
      rulesExportGate: 'Al exportar con violaciones',
      rulesExportGateOff: 'Permitir sin avisos',
      rulesExportGateWarn: 'Advertir',
      rulesExportGateBlock: 'Bloquear exportación',
      rulesSave: 'Guardar reglas',
      rulesSaved: 'Reglas guardadas',
      compositionSectionPaginationLabel: 'Paginación',
      compositionSectionPaginationDesc: 'Tamaño, márgenes y reglas de página',
      compositionSectionTypographyLabel: 'Tipografía',
      compositionSectionTypographyDesc: 'Fuentes, tamaños y espaciado',
      compositionSectionStructureLabel: 'Estructura',
      compositionSectionStructureDesc: 'Capítulos, encabezados y jerarquías',
      compositionSectionNumberingLabel: 'Numeración',
      compositionSectionNumberingDesc: 'Figuras y tablas',
      compositionSectionExportLabel: 'Exportación',
      compositionSectionExportDesc: 'Formatos y ajustes de salida',
      compositionPresetsHeading: 'Preset de composición',
      compositionPresetsSubtitle: 'Elige una configuración base y ajústala a tu proyecto.',
      compositionResetAction: 'Restablecer',
      compositionMarginsHeading: 'Márgenes',
      compositionAppliedTypographyHeading: 'Ajustes de tipografía aplicados',
      compositionAppliedTypographySubtitle: 'Vista rápida de los ajustes principales para esta maquetación.',
      compositionEditTypographyAction: 'Editar tipografía',
      compositionSave: 'Guardar composición',
      compositionSaved: 'Composición guardada',
      compositionHealthSubtitle: 'Resultados de la última composición del documento.',
      compositionHealthCleanMessage: 'El documento compone limpio. No se han encontrado problemas de maquetación. Listo para vista previa y exportación.',
      compositionHealthIssuesMessage: 'El documento tiene {count} violaciones de reglas. Revísalas antes de exportar.',
      compositionPreflightSubtitle: 'Verificación específica de requisitos de cada plataforma.',
      compositionReviewInPreviewAction: 'Revisar en preview',
      compositionTipTitle: 'Consejo',
      compositionTipBody: 'Usa la vista previa para comprobar saltos de capítulo, viudas/huérfanas y el aspecto real de la paginación.',
      compositionTipDismiss: 'Cerrar consejo',
      compositionStructureEmptyMessage: 'Aún no se ha detectado estructura para este documento.',
      compositionStatViolationsLabel: 'violaciones',
      compositionStatRecompositionsLabel: 'recomposiciones',
      healthPanelEyebrow: 'Composición',
      healthPanelTitle: 'Salud del documento',
      healthNoViolations: 'Cero violaciones. El documento compone limpio.',
      healthViolationsCount: '{count} violaciones',
      healthViolationPage: 'pág. {page}',
      healthGoToPreview: 'Abrir preview',
      preflightTitle: 'Pre-flight por canal',
      preflightChannelKdp: 'KDP',
      preflightChannelIngramspark: 'IngramSpark',
      preflightChannelKobo: 'Kobo',
      preflightEmpty: 'Sin incidencias. El documento está listo para este canal.',
      preflightIssueCount: '{count} incidencias',
      preflightSeverityError: 'error',
      preflightSeverityWarning: 'aviso',
      preflightSeverityInfo: 'info',
      preflightWorkspaceChannelsHeading: 'Canales de publicación',
      preflightWorkspaceChannelsSubtitle: 'Valida tu publicación en todos los canales',
      preflightWorkspaceChannelKdpDesc: 'Amazon Kindle Direct Publishing',
      preflightWorkspaceChannelIngramDesc: 'Distribución global',
      preflightWorkspaceChannelKoboDesc: 'Kobo Writing Life',
      preflightWorkspaceGenericChannelLabel: 'PDF / EPUB',
      preflightWorkspaceGenericChannelDesc: 'Archivo de distribución',
      preflightWorkspaceStatusReady: 'Listo',
      preflightWorkspaceSummaryHeading: 'Resumen de incidencias',
      preflightWorkspaceSummarySubtitle: 'Total en los canales de publicación',
      preflightWorkspaceStatBlocking: 'bloqueos',
      preflightWorkspaceStatWarnings: 'avisos',
      preflightWorkspaceStatInfo: 'informaciones',
      preflightWorkspaceInfoNote: 'Corrige los errores bloqueantes para poder publicar tu libro en los canales seleccionados.',
      preflightWorkspaceIncidencesHeading: 'Incidencias · {channel}',
      preflightWorkspaceIncidencesSubtitle: 'Revisa y soluciona las incidencias detectadas en {channel}',
      preflightWorkspaceFilterAll: 'Todos',
      preflightWorkspaceFilterErrors: 'Errores',
      preflightWorkspaceFilterWarnings: 'Avisos',
      preflightWorkspaceFilterInfo: 'Info',
      preflightWorkspaceAreaLabel: 'Área afectada',
      preflightWorkspaceImpactLabel: 'Impacto',
      preflightWorkspaceImpactBlocking: 'Bloquea la publicación en {channel}',
      preflightWorkspaceImpactWarning: 'Requiere revisión, no bloquea la publicación',
      preflightWorkspaceImpactInfo: 'Sugerencia de mejora, no bloquea',
      preflightWorkspaceGoToMetadataAction: 'Ir a Metadatos',
      preflightWorkspaceGoToCompositionAction: 'Ir a Composición',
      preflightWorkspaceViewInPreviewAction: 'Ver en preview',
      preflightWorkspaceAreaMetadata: 'Metadatos',
      preflightWorkspaceAreaStructure: 'Estructura',
      preflightWorkspaceAreaAccessibility: 'Accesibilidad y medios',
      preflightWorkspaceReadyHeading: 'Listo para publicar',
      preflightWorkspaceReadySubtitle: 'Estado general de la publicación',
      preflightWorkspaceReadyLabel: 'Preparación para publicación',
      preflightWorkspaceChecklistHeading: 'Checklist por área',
      preflightWorkspaceChecklistSubtitle: 'Requisitos detectados automáticamente en el documento',
      preflightWorkspaceChecklistOk: 'Correcto',
      preflightWorkspaceNextActionHeading: 'Siguiente acción',
      preflightWorkspaceNextActionMetadata: 'Completar metadatos',
      preflightWorkspaceNextActionStructure: 'Revisar composición',
      preflightWorkspaceNextActionAccessibility: 'Revisar accesibilidad',
      preflightWorkspaceNextActionBody: 'Soluciona el error en {area} para continuar con la publicación en {channel}.',
      preflightWorkspaceNextActionEmptyTitle: 'Sin bloqueos',
      preflightWorkspaceNextActionEmptyBody: 'No hay errores que impidan publicar. Revisa los avisos para pulir la publicación.',
      preflightRules: {
        'kdp.metadata.title': 'KDP exige un título en los metadatos de la publicación.',
        'kdp.metadata.author': 'KDP exige autor/a en los metadatos de la publicación.',
        'kdp.metadata.isbn': 'Sin ISBN: KDP asignará un ASIN propio. Añade el ISBN si lo tienes.',
        'kdp.metadata.language': 'Idioma no declarado: KDP lo usa para el catálogo y los lectores.',
        'kdp.image.alt': 'Imagen sin texto alternativo ({src}); KDP lo exige en el contenido.',
        'kdp.image.resolution': 'Imagen muy pequeña ({lines} líneas estimadas); verifica su resolución antes de publicar.',
        'kdp.fonts.embed': 'La fuente «{font}» no es embebible; el EPUB incrusta Liberation y el resto cae a fuentes del sistema.',
        'ingram.metadata.isbn': 'IngramSpark exige un ISBN propio para publicar.',
        'ingram.metadata.description': 'Descripción recomendada para la ficha de distribución de IngramSpark.',
        'ingram.image.packaging': 'Imagen con origen no empaquetable ({src}); súbela como asset del proyecto.',
        'kobo.metadata.title': 'Kobo exige un título en los metadatos.',
        'kobo.metadata.author': 'Kobo exige autor/a en los metadatos.',
        'kobo.metadata.language': 'Kobo exige el idioma declarado (accesibilidad EPUB).',
        'kobo.a11y.imageAlt': 'Imagen sin texto alternativo ({src}); la accesibilidad EPUB lo exige.',
        'kobo.a11y.headingJump': 'Salto de jerarquía de encabezados (H{from} → H{to}); rompe la navegación accesible.',
      },
      aiAssistantEyebrow: 'Asistente IA',
      aiEthicalCopy: 'Asistente editorial — tú decides. La IA propone cambios sobre el documento; nunca escribe directamente.',
      aiProposeFix: 'Proponer fix',
      aiProposalLoading: 'Generando propuesta…',
      aiProposalError: 'No se pudo generar la propuesta.',
      aiProposalStale: 'El documento cambió desde que se generó la propuesta. Vuelve a generarla.',
      aiProposalAccept: 'Aceptar',
      aiProposalReject: 'Rechazar',
      aiProposalApplying: 'Aplicando…',
      aiModeCloud: 'Operación procesada en la nube',
      aiModeLocal: 'Propuesta local (heurísticas, sin nube)',
      aiAdvisoryBadge: 'Aviso — sin autocorrección',
      aiDiffBefore: 'Antes',
      aiDiffAfter: 'Después',
      aiChangeAdded: 'añadido',
      aiChangeRemoved: 'eliminado',
      aiChangeChanged: 'modificado',
      aiChangeMoved: 'movido',
      aiNoProposals: 'Sin propuestas automáticas para esta incidencia.',
      aiCoherenceButton: 'Revisar coherencia (refs/TOC)',
      aiCoherenceLoading: 'Analizando coherencia…',
      aiCoherenceTitle: 'Coherencia de referencias y TOC',
      aiCoherenceEmpty: 'Sin problemas de coherencia: referencias vivas y TOC correctos.',
      aiIssueBrokenRef: 'Referencia rota a «{target}»',
      aiIssueDuplicateHeading: 'Encabezado duplicado: «{text}»',
      aiIssueMissingChapterHeading: 'Capítulo sin encabezado de nivel 1',
      aiProvenanceTitle: 'Procedencia del contenido',
      aiProvenanceSummary: '{ai} bloques IA · {human} bloques humanos',
      aiCoAuthorEyebrow: 'Co-autor IA',
      aiCoAuthorEthicalCopy:
        'Asistente editorial, no escritor fantasma: la IA propone y tú decides qué entra en tu libro.',
      aiCoAuthorChapterLabel: 'Capítulo',
      aiCoAuthorStyleAction: 'Reescritura de estilo',
      aiCoAuthorArchitectureAction: 'Arquitectura de contenido',
      aiCoAuthorSummaryAction: 'Resumen derivado',
      aiCoAuthorNoProposal: 'Sin propuesta: la IA no devolvió cambios válidos para esta acción.',
      aiWsTitle: 'Asistente IA',
      aiWsTagline: 'La IA propone. Tú decides qué se aplica.',
      aiWsActionsTitle: 'Acciones editoriales',
      aiWsGroupWriting: 'Escritura',
      aiWsGroupDocument: 'Documento',
      aiWsGroupFixes: 'Correcciones',
      aiWsToolStyle: 'Mejorar estilo',
      aiWsToolStyleDesc: 'Mejora claridad y fluidez manteniendo las ideas originales.',
      aiWsToolArchitecture: 'Reorganizar capítulo',
      aiWsToolArchitectureDesc: 'Propone una estructura más clara mediante movimientos y subtítulos.',
      aiWsToolSummary: 'Crear resumen',
      aiWsToolSummaryDesc: 'Crea un capítulo de resumen derivado del contenido del manuscrito.',
      aiWsToolCoherence: 'Revisar coherencia',
      aiWsToolCoherenceDesc: 'Detecta referencias rotas, encabezados duplicados y capítulos sin título.',
      aiWsToolFixes: 'Resolver problemas detectados',
      aiWsToolFixesDesc: 'Propone correcciones para los avisos de composición del documento.',
      aiWsNeedsProvider: 'Requiere proveedor de IA',
      aiWsNeedsEditable: 'Esta operación requiere un documento editable.',
      aiWsManuscript: 'Manuscrito',
      aiWsTargetsTitle: 'Destino',
      aiWsWholeDocument: 'Documento completo',
      aiWsApplyTo: 'Aplicar a',
      aiWsChaptersOne: '1 capítulo',
      aiWsChaptersMany: '{count} capítulos',
      aiWsWordsMany: '{count} palabras',
      aiWsWordsOne: '1 palabra',
      aiWsIdleTitle: 'Selecciona una tarea para generar una propuesta.',
      aiWsIdleBody: 'Cada tarea produce una propuesta que revisas antes de que se aplique nada al documento.',
      aiWsRun: 'Generar propuesta',
      aiWsRunning: 'Generando propuesta…',
      aiWsRunningCloud: 'Procesamiento en la nube. Puede tardar unos segundos.',
      aiWsRunningLocal: 'Análisis local del documento.',
      aiWsRunningTarget: 'Trabajando sobre {target}',
      aiWsProposalTitle: 'Propuesta',
      aiWsChangesTitle: 'Cambios propuestos',
      aiWsAffected: 'Bloques afectados',
      aiWsTargetLabel: 'Destino',
      aiWsModeLabel: 'Procesamiento',
      aiWsCloudMode: 'Procesamiento en la nube',
      aiWsLocalMode: 'Análisis local, sin nube',
      aiWsChangedOne: '1 bloque modificado',
      aiWsChangedMany: '{count} bloques modificados',
      aiWsAddedOne: '1 bloque añadido',
      aiWsAddedMany: '{count} bloques añadidos',
      aiWsRemovedOne: '1 bloque eliminado',
      aiWsRemovedMany: '{count} bloques eliminados',
      aiWsMovedOne: '1 bloque movido',
      aiWsMovedMany: '{count} bloques movidos',
      aiWsHeadingsOne: '1 subtítulo añadido',
      aiWsHeadingsMany: '{count} subtítulos añadidos',
      aiWsNoChanges: 'Esta propuesta no modifica el documento.',
      aiWsFrontMatter: 'Antes del primer capítulo',
      aiWsKindChanged: 'Modificado',
      aiWsKindAdded: 'Añadido',
      aiWsKindRemoved: 'Eliminado',
      aiWsKindMoved: 'Movido',
      aiWsAccept: 'Aceptar cambios',
      aiWsReject: 'Rechazar',
      aiWsApplying: 'Aplicando…',
      aiWsApplied: 'Cambios aplicados al documento.',
      aiWsRejected: 'Propuesta rechazada. El documento no ha cambiado.',
      aiWsStaleTitle: 'El documento ha cambiado desde que se generó esta propuesta.',
      aiWsStaleBody: 'Esta propuesta ya no se puede aplicar. Genera una nueva o descártala.',
      aiWsRegenerate: 'Regenerar propuesta',
      aiWsDiscard: 'Descartar',
      aiWsErrorTitle: 'No se pudo generar la propuesta.',
      aiWsRetry: 'Reintentar',
      aiWsEmpty: 'La IA no propone cambios para esta selección.',
      aiWsUnavailableTitle: 'Asistente IA no disponible',
      aiWsUnavailableBody: 'Las tareas de escritura requieren un proveedor de IA configurado en el servidor. Revisar coherencia sigue disponible.',
      aiWsFixedPdfTitle: 'Documento de diseño fijo',
      aiWsFixedPdfBody: 'Este proyecto usa el PDF original sin edición: la IA no puede proponer cambios sobre él.',
      aiWsContextTitle: 'Contexto activo',
      aiWsContextProject: 'Proyecto',
      aiWsContextTarget: 'Destino',
      aiWsContextSize: 'Tamaño',
      aiWsContextBlocks: '{count} bloques',
      aiWsContextChapters: 'Capítulos',
      aiWsContextLanguage: 'Idioma',
      aiWsContextVoice: 'Voz editorial',
      aiWsVoiceApplied: 'Voz editorial aplicada',
      aiWsVoiceNone: 'Sin perfil de marca activo',
      aiWsContextProcessing: 'Procesamiento',
      aiWsProcessingCloud: 'En la nube',
      aiWsProcessingNone: 'Sin proveedor de IA',
      aiWsHistoryTitle: 'Historial IA',
      aiWsHistoryEmpty: 'Aún no se ha aplicado ninguna operación de IA.',
      aiWsHistoryApplied: 'Aplicada',
      aiWsHistoryBlocksOne: '1 bloque',
      aiWsHistoryBlocksMany: '{count} bloques',
      aiWsHistoryNote: 'Solo constan las operaciones aceptadas.',
      aiWsIssuesTitle: 'Problemas de coherencia',
      aiWsIssuesNone: 'Sin problemas de coherencia: referencias vivas y encabezados correctos.',
      aiWsIssueWarning: 'Aviso',
      aiWsIssueIn: 'En «{where}»',
      aiWsIssueProposalsTitle: 'Propuestas de corrección',
      aiWsFixesTitle: 'Problemas del documento',
      aiWsFixesEmpty: 'No hay avisos de composición que la IA pueda corregir.',
      aiWsProposeFix: 'Proponer corrección',
      aiWsNoFixProposal: 'Sin propuestas automáticas para este aviso.',
      aiWsTargetsToggle: 'Capítulos',
      aiWsContextToggle: 'Acciones y contexto',
      aiWsLiveReady: 'Propuesta lista para revisar.',
      aiWsLiveLoading: 'Generando propuesta.',
      aiWsGroupToggle: 'Mostrar u ocultar {title}',
      aiWsCapabilitiesTitle: 'Qué puede hacer la IA aquí',
      aiWsAuditNote: 'Cada propuesta aceptada queda registrada para la declaración de uso de IA.',
      exWsTitle: 'Exportar',
      exWsFormatsTitle: 'Formatos de salida',
      exWsFormatsHint: 'Selecciona el formato más adecuado para tu libro.',
      exWsPdfDesc: 'Publicación final para impresión o distribución.',
      exWsPdfOriginalDesc: 'PDF original del proyecto, sin modificar.',
      exWsEpubDesc: 'Libro electrónico reflowable.',
      exWsDocxDesc: 'Documento editable.',
      exWsHtmlDesc: 'Versión web interoperable.',
      exWsMarkdownDesc: 'Contenido estructurado en texto.',
      exWsKindFixed: 'Maquetación fija',
      exWsKindReflow: 'Reflowable',
      exWsKindEditable: 'Editable',
      exWsKindWeb: 'Web',
      exWsKindText: 'Texto',
      exWsUnavailable: 'No disponible',
      exWsUnavailableFixedPdf: 'Este proyecto conserva el PDF original como maquetación fija.',
      exWsConfigTitle: 'Configuración',
      exWsConfigHint: 'Opciones de exportación para {format}.',
      exWsPageSize: 'Tamaño de página',
      exWsPageSizeHint: 'Solo para esta exportación; no cambia el documento.',
      exWsMargins: 'Márgenes',
      exWsMarginsValue: 'Sup. {top} · Inf. {bottom} · Izq. {left} · Der. {right} mm',
      exWsTypography: 'Tipografía',
      exWsTypographyValue: '{size} px · interlineado {line}',
      exWsCoverRow: 'Portada',
      exWsBackCoverRow: 'Contraportada',
      exWsIncluded: 'Incluida',
      exWsNumbering: 'Numeración de páginas',
      exWsNumberingOn: 'Activa',
      exWsNumberingOff: 'Desactivada',
      exWsPdfSourceNote: 'La vista previa conserva la paginación del documento original; el PDF se compone con los ajustes de salida y puede diferir.',
      exWsPdfOriginalNote: 'Se descargará el PDF original, byte a byte, sin pasar por la composición.',
      exWsEditComposition: 'Editar composición',
      exWsEpubNote: 'Libro electrónico reflowable: se adapta al lector; no copia la maquetación impresa.',
      exWsEpubCoverNote: 'La portada del EPUB es una página generada con los metadatos del libro, no el diseño de la Portada.',
      exWsEpubNav: 'Navegación',
      exWsEpubNavValue: 'Índice con encabezados H1–H3',
      exWsDocxNote: 'Formato editable; la maquetación puede variar según el procesador de textos.',
      exWsDocxStructure: 'Encabezados, párrafos, listas, tablas e imágenes como elementos nativos.',
      exWsHtmlNote: 'Contenido semántico para la web; no es una vista de impresión.',
      exWsMarkdownNote: 'Texto estructurado: encabezados y listas, sin maquetación visual.',
      exWsMetadata: 'Metadatos',
      exWsTitleLabel: 'Título',
      exWsAuthorLabel: 'Autor',
      exWsLanguageLabel: 'Idioma',
      exWsIsbnLabel: 'ISBN',
      exWsNotSet: 'Sin definir',
      exWsEditMetadata: 'Editar en Datos del documento',
      exWsFileName: 'Nombre del archivo',
      exWsCheckTitle: 'Comprobación final',
      exWsCheckHint: 'Revisa el estado de tu libro antes de exportar.',
      exWsCheckContent: 'Contenido',
      exWsCheckContentDetail: '{chapters} capítulos · {words} palabras',
      exWsCheckCover: 'Portada',
      exWsCheckBackCover: 'Contraportada',
      exWsCheckCoverOk: 'Diseño configurado',
      exWsCheckCoverEmpty: 'Sin diseño',
      exWsCheckMetadata: 'Metadatos',
      exWsCheckFonts: 'Fuentes',
      exWsCheckImages: 'Imágenes',
      exWsCheckComposition: 'Composición',
      exWsCheckAi: 'Uso de IA',
      exWsCheckOk: 'Sin incidencias',
      exWsCheckIssues: '{count} incidencias',
      exWsCheckPartial: 'Comprobación parcial: la resolución real de las imágenes no se verifica.',
      exWsAiRequired: 'Requiere declaración',
      exWsAiNotRequired: 'No requiere declaración',
      exWsAiUnconfirmed: 'Origen no confirmado',
      exWsReview: 'Revisar',
      exWsBlocksFormat: 'Bloquea {format}',
      exWsFormatIssues: 'Afecta a {format}',
      exWsReady: 'Listo para exportar',
      exWsReadyBody: 'Tu libro está preparado para generarse en {format}.',
      exWsReadyWarnings: 'Puedes exportar {format}; hay {count} advertencias que conviene revisar.',
      exWsAttention: 'Requiere atención',
      exWsAttentionBody: '{format} está bloqueado por la política del documento mientras haya {count} errores.',
      exWsErrorsCount: '{count} errores críticos',
      exWsErrorsOne: '1 error crítico',
      exWsWarningsCount: '{count} advertencias',
      exWsWarningsOne: '1 advertencia',
      exWsExport: 'Exportar {format}',
      exWsExporting: 'Generando {format}…',
      exWsResultTitle: 'Archivo generado',
      exWsResultVerified: 'Verificado',
      exWsResultFailed: 'El archivo generado no ha superado la verificación y no se ha descargado.',
      exWsDownload: 'Descargar',
      exWsRecentTitle: 'Generados en esta sesión',
      exWsRecentEmpty: 'Aún no has generado archivos en esta sesión.',
      exWsErrorTitle: 'No se pudo exportar',
      exWsErrorHttp: 'El servidor respondió con un error ({status}).',
      exWsErrorNetwork: 'No se pudo contactar con el servidor.',
      exWsLiveBusy: 'Generando el archivo.',
      exWsLiveDone: 'Archivo generado y verificado.',
      exWsLiveFail: 'La exportación ha fallado.',
      exWsLaunchTitle: 'Publicación y lanzamiento',
      exWsLaunchShow: 'Mostrar publicación y lanzamiento',
      exWsVNonEmpty: 'Contenido no vacío',
      exWsVContentType: 'Tipo de contenido correcto',
      exWsVPdfHeader: 'Cabecera PDF',
      exWsVPdfTrailer: 'Cierre del archivo PDF',
      exWsVPdfPages: 'Páginas presentes',
      exWsVZipPackage: 'Paquete válido',
      exWsVDocxDocument: 'Parte principal del documento',
      exWsVDocxText: 'Texto presente',
      exWsVEpubMimetype: 'mimetype EPUB',
      exWsVEpubContainer: 'container.xml',
      exWsVEpubPackage: 'Paquete OPF y spine',
      exWsVEpubNavigation: 'Navegación',
      exWsVEpubChapters: 'Capítulos',
      exWsVHtmlDocument: 'Documento HTML completo',
      exWsVHtmlBody: 'Cuerpo con contenido',
      exWsVMarkdownText: 'Texto Markdown',
      kdpDisclosureTitle: 'Declaración de contenido IA (KDP)',
      kdpDisclosureRequiredBadge: 'Requerida: contenido AI-assisted',
      kdpDisclosureExemptBadge: 'Exenta: contenido 100% humano',
      kdpDisclosureHelper:
        'Copia este texto en la pregunta de Amazon KDP sobre contenido generado con IA al publicar.',
      exportGateBlockedMessage: 'Exportación bloqueada: resuelve las violaciones del documento primero.',
      exportGateWarnMessage: 'Aviso: el documento tiene {count} violaciones de composición.',
      metadataPanelEyebrow: 'Producto digital',
      metadataPanelTitle: 'Metadatos de la publicación',
      metadataPanelDescription: 'Se inyectan en la portadilla, la página legal y la exportación, y sincronizan portada y contraportada.',
      metadataIsbnLabel: 'ISBN (opcional)',
      metadataDescriptionLabel: 'Descripción',
      metadataKeywordsLabel: 'Keywords',
      metadataKeywordsHelper: 'Separadas por comas',
      metadataLanguageLabel: 'Idioma',
      metadataSave: 'Guardar metadatos',
      metadataSaved: 'Metadatos guardados',
      brandPanelEyebrow: 'Identidad de marca',
      brandPanelTitle: 'Perfil de marca',
      brandPanelDescription:
        'Tema de marca opcional (paleta, tipografía y proporciones) aplicado a los exports. Independiente de las reglas de estructura.',
      brandSelectLabel: 'Perfil aplicado al proyecto',
      brandNoneOption: 'Sin perfil de marca',
      brandStatusDraft: 'Borrador',
      brandStatusActive: 'Activo',
      brandStatusDeprecated: 'Obsoleto',
      brandActivateAction: 'Activar',
      brandUploadLabel: 'Crear perfil desde manual de identidad (PDF)',
      brandUploadAction: 'Extraer perfil',
      brandUploading: 'Extrayendo…',
      brandSaved: 'Perfil de marca actualizado',
      brandVersionLabel: 'versión',
      brandWorkspaceIdentityHeading: 'Identidad aplicada',
      brandWorkspaceIdentitySubtitle: 'Perfil de marca en uso en esta publicación',
      brandWorkspaceSourceLabel: 'Fuente',
      brandWorkspaceUploadDateLabel: 'Fecha de carga',
      brandWorkspaceChangeProfileAction: 'Cambiar perfil',
      brandWorkspaceDisconnectAction: 'Desconectar',
      brandWorkspaceAboutHeading: 'Acerca de este perfil',
      brandWorkspaceAboutEmpty: 'Este perfil no tiene reglas de marca registradas en el manual analizado.',
      brandWorkspacePaletteEmpty: 'No se detectaron colores declarados en el manual analizado.',
      brandWorkspaceTypefaceEmpty: 'No se detectó esta tipografía en el manual analizado.',
      brandWorkspaceNoProfileTitle: 'Sin identidad de marca aplicada',
      brandWorkspaceNoProfileBody: 'Aplica un perfil existente o crea uno nuevo desde un manual de identidad en PDF.',
      brandWorkspaceVisualSystemHeading: 'Sistema visual',
      brandWorkspaceVisualSystemSubtitle: 'Elementos de identidad aplicados a esta publicación',
      brandWorkspacePaletteHeading: 'Paleta de color',
      brandWorkspaceTypographyHeading: 'Tipografías de la marca',
      brandWorkspaceTypographyDisplayCaption: 'Títulos y destacados',
      brandWorkspaceTypographyBodyCaption: 'Texto y datos',
      brandWorkspaceTokensHeading: 'Tokens de marca aplicados',
      brandWorkspaceTokenAccent: 'Acento',
      brandWorkspaceTokenSurface: 'Superficie',
      brandWorkspaceTokenText: 'Texto',
      brandWorkspaceTokenAccentMuted: 'Acento secundario',
      brandWorkspacePaletteRoleInk: 'Principal',
      brandWorkspacePaletteRolePaper: 'Superficie',
      brandWorkspacePaletteRoleAccent: 'Acento',
      brandWorkspacePaletteRoleAccentMuted: 'Acento secundario',
      brandWorkspaceApplicationHeading: 'Aplicación en la publicación',
      brandWorkspaceApplicationSubtitle: 'Estado real de la identidad visual en cada superficie',
      brandWorkspaceSurfaceDocument: 'Documento',
      brandWorkspaceSurfaceExport: 'Exportación',
      brandWorkspaceSurfaceCover: 'Portada',
      brandWorkspaceSurfaceBackCover: 'Contraportada',
      brandWorkspaceStatusApplied: 'Aplicado',
      brandWorkspaceStatusNotConnected: 'No conectado',
      brandWorkspaceStatusNone: 'Sin perfil',
      brandWorkspaceDocumentAppliedDesc: 'Tipografías y colores aplicados a la composición',
      brandWorkspaceExportAppliedDesc: 'Perfil incrustado en PDF y EPUB',
      brandWorkspaceCoverNotConnectedDesc: 'La portada usa su propio estudio de diseño, independiente del perfil de marca',
      brandWorkspaceBackCoverNotConnectedDesc: 'La contraportada usa su propio estudio de diseño, independiente del perfil de marca',
      brandWorkspaceStatusHeading: 'Estado de identidad',
      brandWorkspaceStatusSubtitle: 'Validación del perfil aplicado',
      brandWorkspaceCheckManualTitle: 'Manual analizado',
      brandWorkspaceCheckManualBody: '{fileName} procesado correctamente.',
      brandWorkspaceCheckActiveTitle: 'Perfil activo',
      brandWorkspaceCheckActiveBodyOk: 'Aplicado a esta publicación.',
      brandWorkspaceCheckActiveBodyWarn: 'El perfil aplicado sigue en borrador.',
      brandWorkspaceCheckSurfacesTitle: '{count} superficies vinculadas',
      brandWorkspaceCheckSurfacesBody: 'Documento y exportación (PDF, EPUB).',
      brandWorkspaceCheckDecoupledTitle: 'Reglas de estructura independientes',
      brandWorkspaceCheckDecoupledBody: 'Convive con las reglas de maquetación del proyecto sin conflictos.',
      brandWorkspaceToolsHeading: 'Herramientas',
      brandWorkspaceToolsSubtitle: 'Gestiona perfiles de marca para tus publicaciones.',
      brandWorkspaceManageHeading: 'Ver y aplicar perfiles',
      brandWorkspaceManageEmpty: 'Todavía no has creado ningún perfil de marca.',
      brandWorkspaceApplyAction: 'Aplicar',
      brandWorkspaceAppliedBadge: 'Aplicado',
      brandWorkspaceInfoNote: 'La identidad visual se aplica automáticamente a la composición y exportación del proyecto.',
      brandWorkspaceUsageLabel: '{percent}% de uso',
      brandConfidenceHigh: 'Confianza alta',
      brandConfidenceMedium: 'Confianza media',
      brandConfidenceLow: 'Confianza baja',
      reimportButton: 'Reimportar DOCX',
      reimportDialogTitle: 'Reimportar documento',
      reimportDialogDescription: 'Sube la versión revisada del archivo original. El contenido se fusiona por estructura: se conservan portada, contraportada, reglas y ajustes manuales.',
      reimportAnalyzing: 'Analizando archivo…',
      reimportConfirmLabel: 'Confirmar reimportación',
      reimportCancelLabel: 'Cancelar',
      reimportSummaryUpdate: '{count} capítulos se actualizarán',
      reimportSummaryAdd: '{count} capítulos se añadirán',
      reimportSummaryKeep: '{count} capítulos se conservan (no están en el archivo)',
      reimportResultTitle: 'Reimportación completada',
      reimportDone: 'Cerrar',
      reimportError: 'No se pudo reimportar el archivo.',
      structureToggleLabel: 'Aplicar estructura de referencia',
      structureToggleHint:
        'Genera un andamiaje vacío (partes, capítulos y subsecciones) a partir de la estructura de un documento de referencia. Nunca copia contenido ni voz de la fuente.',
      structureConfigureAction: 'Configurar estructura de referencia',
      structureConfiguredBadge: 'Estructura confirmada: {summary}',
      structureDialogTitle: 'Estructura de referencia',
      structureDialogDescription:
        'Sube un documento de referencia o elige un perfil guardado. Revisarás el esquema inferido antes de aplicarlo: nada se aplica sin tu confirmación.',
      structureSourceUploadLabel: 'Subir documento de referencia',
      structureSourceSavedLabel: 'Perfiles de estructura guardados',
      structureNoSavedProfiles: 'Aún no tienes perfiles de estructura guardados.',
      structureAnalyzing: 'Analizando estructura…',
      structureConfirmTitle: 'Confirma el esquema inferido',
      structureHierarchyLine: 'Jerarquía: {levels} (profundidad {depth})',
      structureSummaryLine: '{parts} partes · {chapters} capítulos · {subsections} subsecciones',
      structureFunctionMissing: 'sin inferir (edítala después)',
      structureConfidencePrefix: 'confianza:',
      structureSaveProfileLabel: 'Guardar como perfil reutilizable',
      structureProfileNamePlaceholder: 'Nombre del perfil',
      structureConfirmAction: 'Confirmar estructura',
      structureDiscardAction: 'Descartar',
      structureError: 'No se pudo analizar el documento de referencia.',
      referenceEditorialToggleLabel: 'Usar perfil editorial de referencia',
      referenceEditorialToggleHint: 'El documento aporta estilo y reglas de composición. Tu manuscrito conserva su propia estructura y contenido.',
      referenceEditorialConfigureAction: 'Analizar estilo editorial',
      referenceEditorialTitle: 'Perfil editorial de referencia',
      referenceEditorialDescription: 'Hemos analizado el diseño del documento, sin copiar su contenido.',
      referenceEditorialStyleTab: 'Estilo editorial',
      referenceEditorialStructureTab: 'Estructura observada',
      referenceEditorialUseAction: 'Usar estilo de referencia',
      referenceEditorialNoStyle: 'No hemos podido obtener un estilo editorial fiable.',
      referenceEditorialBody: 'Tipografía del cuerpo',
      referenceEditorialHeadings: 'Títulos de capítulo',
      referenceEditorialPage: 'Página y márgenes',
      referenceEditorialObservedWarning: 'Esta estructura es informativa y no se copiará al nuevo manuscrito.',
      referenceEditorialConfidenceHigh: 'Confianza alta',
      referenceEditorialConfidenceMedium: 'Confianza media',
      referenceEditorialConfidenceLow: 'Confianza baja',
      referenceEditorialSaveLabel: 'Guardar como perfil reutilizable',
      referenceEditorialSavedProfiles: 'Mis estilos editoriales',
      healthRecomposedBadge: 'Recompuesto desde la pág. {page}',
      healthDiffTitle: 'Cambios desde la última edición',
      healthDiffShift: '{title}: pág. {from} → {to}',
      healthDiffToc: '{count} entradas al índice',
      healthDiffViolations: '{count} violaciones nuevas',
      healthTelemetrySummary: '{count} recomposiciones · última {lastMs} ms · media {avgMs} ms',
      healthRevertLabel: 'Recompuesto tras tu último guardado en «{chapter}». Puedes restaurar el contenido anterior.',
      healthRevertAction: 'Revertir',
      healthReverting: 'Revirtiendo…',
      previewModalZoomOut: 'Reducir zoom',
      previewModalZoomIn: 'Aumentar zoom',
      previewModalSingleView: 'Vista de 1 página',
      previewModalSpreadView: 'Vista de 2 páginas',
      previewModalLaptop: 'Laptop (6x9)',
      previewModalTablet: 'Tablet (5.5x8.5)',
      previewModalMobile: 'Móvil (3.7x6.2)',
      previewModalPrevious: 'Anterior',
      previewModalNext: 'Siguiente',
      previewModalPage: 'Página',
      previewModalOf: 'de',
      previewModalClose: 'Cerrar',
      previewModalAdvanced: 'Vista previa avanzada',
      previewModalTocShow: 'Mostrar índice',
      previewModalTocHide: 'Ocultar índice',
      previewModalTocHeading: 'Índice',
      previewModalZoomSlider: 'Nivel de zoom de la vista previa',
      previewModalEmptyState: 'Sin contenido para mostrar',
      previewModalUntitledProject: 'Proyecto sin título',
      previewModalUntitledChapter: 'Capítulo sin título',
      previewModalCoverAlt: 'Portada de vista previa',
      previewModalBackCoverAlt: 'Contraportada de vista previa',
      pwTitle: 'Vista previa',
      pwRailTitle: 'Páginas',
      pwModeGroup: 'Modo de vista',
      pwModeDocument: 'Documento',
      pwModeSpread: 'Pliego',
      pwModeCover: 'Portada',
      pwCoverFront: 'Portada',
      pwCoverBack: 'Contraportada',
      pwCoverSelector: 'Superficie de portada',
      pwPageLabel: 'Página',
      pwPageOfTotal: 'de {total}',
      pwPrevPage: 'Página anterior',
      pwNextPage: 'Página siguiente',
      pwZoomOut: 'Reducir zoom',
      pwZoomIn: 'Aumentar zoom',
      pwFit: 'Ajustar',
      pwFitTitle: 'Ajustar al área',
      pwFullscreen: 'Pantalla completa',
      pwExitFullscreen: 'Salir de pantalla completa',
      pwExport: 'Exportar',
      pwCompositionTitle: 'Composición',
      pwDestination: 'Destino de lectura',
      pwDestPrint: 'Impresión',
      pwDestDesktop: 'Escritorio',
      pwDestTablet: 'Tableta',
      pwDestEreader: 'Lector electrónico',
      pwViewPrint: 'Vista de impresión',
      pwViewDesktop: 'Vista de escritorio',
      pwViewTablet: 'Vista de tableta',
      pwViewEreader: 'Vista de lector electrónico',
      pwFormat: 'Formato',
      pwMargins: 'Márgenes',
      pwMarginTop: 'Superior',
      pwMarginBottom: 'Inferior',
      pwMarginInner: 'Interior',
      pwMarginOuter: 'Exterior',
      pwMarginsNote: 'Valores efectivos de la composición. La vista previa no modifica el documento.',
      pwPagesSection: 'Páginas',
      pwPagesTotal: 'Total',
      pwPagesContent: 'Páginas de contenido',
      pwPagesPreliminary: 'Páginas preliminares',
      pwPagesCover: 'Portada',
      pwPagesBackCover: 'Contraportada',
      pwPresent: 'Incluida',
      pwAbsent: 'No incluida',
      pwPreflight: 'Comprobación previa (preflight)',
      pwPfFonts: 'Fuentes',
      pwPfImages: 'Imágenes',
      pwPfMetadata: 'Metadatos',
      pwPfComposition: 'Composición',
      pwPfSafeArea: 'Zona segura y sangrado',
      pwPfOk: 'Sin incidencias',
      pwPfUnchecked: 'No comprobado',
      pwPfPartial: 'Comprobación parcial: la resolución real de las imágenes no se verifica en el navegador.',
      pwPfFindingsCount: '{count} incidencias',
      pwPfGoToPage: 'Ir a la página {page}',
      pwFixedNotice: 'Diseño fijo: se conserva la paginación del documento original; el destino solo cambia el marco de visualización.',
      pwRecomposedNotice: 'Recompuesto para este destino. El documento no se modifica.',
      pwSpreadUnavailable: 'El pliego no está disponible en este destino.',
      pwThumbPage: 'Página {n}',
      pwRailToggle: 'Mostrar páginas',
      pwPanelToggle: 'Mostrar composición',
      pwBusy: 'Recomponiendo…',
      pwStageLabel: 'Escenario de la vista previa',
      pwEmptyPage: 'Página sin contenido',
      onboardingEyebrow: 'Bienvenido a tu workspace editorial',
      onboardingStepLabel: 'Paso {step} de {total}',
      onboardingStep1Title: 'Revisa sin miedo',
      onboardingStep1Body: 'Edita, reordena y reescribe a tu ritmo: el documento se recompone solo con cada cambio.',
      onboardingStep2Title: 'Nunca más un índice desactualizado',
      onboardingStep2Body: 'El índice y la paginación se regeneran solos mientras trabajas. Tu libro siempre está al día.',
      onboardingStep3Title: 'Publica sin rechazos',
      onboardingStep3Body: 'El panel de salud y las reglas del documento vigilan cada detalle antes de exportar.',
      onboardingNext: 'Siguiente',
      onboardingSkip: 'Saltar introducción',
      onboardingDone: 'Entendido',
      onboardingClose: 'Cerrar introducción',
      documentDataOpen: 'Datos del documento',
      documentDataModalTitle: 'Datos del documento',
      documentDataModalDescriptionPreCreate:
        'Revisa la composición detectada en el archivo antes de crear el proyecto.',
      documentDataModalDescriptionProject: 'Composición, estructura y marca de este documento.',
      documentDataCloseLabel: 'Cerrar',
      documentDataSourceBadgeVerified: 'Verificado en fuente',
      documentDataSourceBadgeOdt: 'Extraído de ODT',
      documentDataSourceBadgeNotExtracted: 'No extraído',
      documentDataPlainTextHeading: 'Contenido TXT',
      documentDataPlainTextDescription: 'TXT aporta texto plano y estructura inferida; no define tipografía ni geometría de página.',
      documentDataLinesLabel: 'Líneas',
      documentDataWordsLabel: 'Palabras',
      documentDataCharactersLabel: 'Caracteres',
      documentDataEncodingLabel: 'Codificación',
      documentDataSourcePresentationHeading: 'Presentación del archivo',
      documentDataPlainTextPresentation: 'No definida por TXT',
      documentDataCurrentPresentationHeading: 'Presentación actual',
      documentDataTalentDefaultPresentation: 'Se aplican los valores efectivos de Anclora Talent. Origen: predeterminado de Anclora Talent.',
      documentDataCompositionHeading: 'Composición',
      documentDataFontFamilyLabel: 'Familia tipográfica',
      documentDataFontSizeLabel: 'Tamaño (pt)',
      documentDataLineHeightLabel: 'Interlineado',
      documentDataMarginPresetLabel: 'Preset de márgenes',
      documentDataMarginPresetCompact: 'Compacto',
      documentDataMarginPresetNormal: 'Normal',
      documentDataMarginPresetSpacious: 'Espacioso',
      documentDataMarginPresetBookStyle: 'Estilo libro',
      documentDataMarginPresetMinimal: 'Mínimo',
      documentDataMarginPresetCustom: 'Personalizado',
      documentDataMarginTopLabel: 'Superior',
      documentDataMarginBottomLabel: 'Inferior',
      documentDataMarginLeftLabel: 'Izquierdo',
      documentDataMarginRightLabel: 'Derecho',
      documentDataStructureHeading: 'Estructura detectada',
      documentDataStructureHierarchyLabel: 'Jerarquía',
      documentDataStructureMacroLabel: 'Patrón macro',
      documentDataStructureObservedLabel: 'Capítulos observados',
      documentDataReferenceLabel: 'Referencia editorial',
      documentDataStructureVerified: 'Verificado en fuente',
      documentDataStructureInferred: 'Inferido de un documento',
      documentDataScopeHeading: 'Ámbito de la composición',
      documentDataScopeProjectLabel: 'Solo este proyecto',
      documentDataScopeGlobalLabel: 'Todos mis proyectos',
      documentDataOverwriteLabel: 'Sobrescribir personalizados',
      documentDataBrandHeading: 'Marca',
      documentDataBrandProfileLabel: 'Perfil de marca',
      documentDataBrandNoneOption: 'Sin marca',
      documentDataBrandScopeProductLabel: 'Este producto',
      documentDataBrandScopeAllLabel: 'Todos mis proyectos',
      documentDataBrandScopeHeading: 'Ámbito de la marca',
      documentDataHierarchyHint:
        'La composición se resuelve: proyecto > global > sistema. La marca: explícita > predeterminada > ninguna. La marca aporta familias y paleta; la composición aporta tamaño, márgenes e interlineado.',
      documentDataCancelLabel: 'Cancelar',
      documentDataSaveLabel: 'Guardar',
      documentDataSavingLabel: 'Guardando…',
      documentDataSaveError: 'No se pudo guardar. Inténtalo de nuevo.',
      documentDataConfirmLabel: 'Confirmar',
      documentDataReopenButton: 'Revisar datos del documento',
      documentDataSummaryHeading: 'Información del documento',
      documentDataTitleLabel: 'Título',
      documentDataSubtitleLabel: 'Subtítulo',
      documentDataAuthorLabel: 'Autor',
      documentDataCreatedLabel: 'Fecha de creación',
      documentDataPagesLabel: 'Páginas',
      documentDataChaptersLabel: 'Capítulos',
      documentDataUnavailableValue: 'Sin especificar',
      markdownSourceHeading: 'Estructura del archivo',
      markdownSourceDescription: 'Markdown aporta contenido y semántica; la presentación visual se aplica por separado.',
      markdownImportModeHeading: '¿Cómo quieres importar este Markdown?',
      markdownModeSourceSemanticTitle: 'Mantener estructura Markdown',
      markdownModeSourceSemanticDescription: 'Conserva títulos, listas, citas, tablas, enlaces y demás estructura. La presentación visual usa los valores de Anclora Talent.',
      markdownModeMaterializedTitle: 'Crear documento maquetado',
      markdownModeMaterializedDescription: 'Convierte la estructura Markdown en un documento editorial con tipografía, márgenes, tamaños y estilos definidos.',
      markdownModeRecommended: 'Recomendado',
      markdownStructureHeading: 'Estructura semántica',
      markdownSourcePresentationHeading: 'Presentación del archivo',
      markdownSourcePresentationNone: 'No definida por Markdown',
      markdownCurrentPresentationHeading: 'Presentación actual',
      markdownDefaultOrigin: 'Predeterminado de Anclora Talent',
      markdownMaterializedOrigin: 'Generado por Anclora Talent',
      markdownMaterializedPresentationHeading: 'Presentación generada',
      markdownStatH1: 'H1', markdownStatH2: 'H2', markdownStatH3: 'H3', markdownStatH4: 'H4',
      markdownStatParagraphs: 'Párrafos', markdownStatLists: 'Listas', markdownStatBlockquotes: 'Citas', markdownStatTables: 'Tablas',
      markdownStatLinks: 'Enlaces', markdownStatImages: 'Imágenes', markdownStatCode: 'Código', markdownStatFootnotes: 'Notas',
      contentPreviewAction: 'Vista previa',
      contentTabResumen: 'Resumen',
      contentTabMetadatos: 'Metadatos',
      contentTabComposicion: 'Composición',
      contentTabMarca: 'Marca',
      contentTabPreflight: 'Pre-flight',
      contentTabVersiones: 'Versiones',
      contentSaving: 'Guardando…',
      contentSaved: 'Guardado',
      contentSavedJustNow: 'Guardado justo ahora',
      contentSavedMinutesAgo: 'Guardado hace {count} min',
      contentSummaryDocumentStateTitle: 'Estado del documento',
      contentSummaryDocumentStateDescription: 'Información general de tu publicación',
      contentSummaryEditAction: 'Editar',
      contentSummaryEditMetadataAction: 'Editar metadatos',
      contentSummaryStatsChapter: 'Capítulo',
      contentSummaryStatsChapters: 'Capítulos',
      contentSummaryStatsWords: 'Palabras',
      contentSummaryStatsCharacters: 'Caracteres',
      contentSummaryStatsReadingTime: 'Lectura',
      contentSummaryStatsPages: 'Páginas',
      contentSummaryCompositionSubtitle: 'Plantilla y reglas de maquetación',
      contentSummaryConfigureAction: 'Configurar',
      contentSummaryReviewRulesAction: 'Revisar reglas',
      contentSummaryRulePagination: 'Paginación',
      contentSummaryRuleStructure: 'Integridad estructural',
      contentSummaryRuleMedia: 'Media y numeración',
      contentSummaryRuleViolations: 'Violaciones actuales',
      contentSummaryActiveCount: '{count} activa',
      contentSummaryBrandSubtitle: 'Identidad visual en esta publicación',
      contentSummaryBrandEmptyTitle: 'Sin marca aplicada',
      contentSummaryBrandEmptyBody: 'Aplica un perfil de marca desde la pestaña Marca.',
      contentSummaryHealthSubtitle: 'Revisión general de la publicación',
      contentSummaryHealthMetadataOkTitle: 'Metadatos completos',
      contentSummaryHealthMetadataOkBody: 'Toda la información esencial está completa.',
      contentSummaryHealthMetadataWarnTitle: 'Metadatos incompletos',
      contentSummaryHealthMetadataWarnBody: 'Completa título, autor y subtítulo.',
      contentSummaryHealthCompositionOkTitle: 'Composición sin avisos',
      contentSummaryHealthCompositionOkBody: 'No se han encontrado violaciones de las reglas.',
      contentSummaryHealthCompositionWarnTitle: 'Composición: {count} avisos',
      contentSummaryHealthCompositionWarnBody: 'Revisa las reglas con advertencias.',
      contentSummaryHealthPreflightOkTitle: 'Listo para preview',
      contentSummaryHealthPreflightOkBody: 'No se han encontrado bloqueos.',
      contentSummaryHealthPreflightWarnTitle: 'Pre-flight: {count} incidencias',
      contentSummaryHealthPreflightWarnBody: 'Revisa las incidencias por canal.',
      contentSummaryPreflightSubtitle: 'Validación para plataformas de publicación',
      contentSummaryActivityTitle: 'Última actividad',
      contentSummaryActivitySubtitle: 'Historial de cambios de este documento',
      contentSummaryActivityEmpty: 'Aún no hay versiones guardadas.',
      contentSummaryViewHistoryAction: 'Ver historial',
      contentSummaryBottomAssistant: 'Asistente editorial',
      contentSummaryBottomCoherence: 'Revisar coherencia',
      contentSummarySaveVersionAction: 'Guardar versión',
      metadataIdentityTitle: 'Identidad de la publicación',
      metadataIdentitySubtitle: 'Información bibliográfica y comercial de tu libro.',
      metadataSyncBanner: 'Datos principales sincronizan portada, contraportada y exportación.',
      metadataChangeCoverAction: 'Cambiar portada',
      metadataCoverSyncCaption: 'La portada se actualiza automáticamente con los metadatos.',
      metadataKeywordsChipHelper: 'Añade hasta 10 palabras clave.',
      metadataCompletenessTitle: 'Completitud de metadatos',
      metadataCompletenessSubtitle: 'Completa la información para una mejor visibilidad.',
      metadataStatusComplete: 'Completo',
      metadataStatusMissing: 'Requerido',
      metadataStatusPending: 'Pendiente',
      metadataStatusRecommended: 'Recomendado',
      metadataRecommendationsTitle: '{count} recomendaciones',
      metadataRecommendationsBody: 'Completa los campos pendientes para mejorar la visibilidad de tu publicación.',
      metadataSummaryTitle: 'Resumen de publicación',
      metadataSaveHelper: 'Los cambios se guardan en el proyecto y se aplican a la portada, contraportada y exportación.',
    },
    filestudio: {
      badgeLocal: 'Procesado en tu dispositivo',
      badgeService: 'Procesado en la nube privada de Anclora',
      badgeBrowser: 'Procesado en tu navegador',
      settingsEyebrow: 'Integraciones',
      settingsTitle: 'FileStudio — conversión de archivos',
      settingsDescription:
        'Empareja el Agente Local de FileStudio para convertir y post-procesar archivos en tu propio dispositivo, sin subir el contenido.',
      statusLabel: 'Estado',
      statusPaired: 'Agente Local emparejado',
      statusPending: 'Emparejamiento pendiente',
      statusNone: 'Sin agente emparejado',
      pairTitle: 'Emparejar agente local',
      pairRequestIdLabel: 'ID de solicitud',
      pairRequestIdHint: 'El Agente Local lo muestra junto al código de emparejamiento.',
      pairCodeLabel: 'Código de 6 dígitos',
      pairSubmit: 'Emparejar',
      pairSubmitting: 'Emparejando…',
      pairSuccess: 'Agente Local emparejado correctamente.',
      pairError: 'No se pudo completar el emparejamiento.',
      optimizeButton: 'Optimizar portada (3 tamaños)',
      optimizeWorking: 'Enviando a FileStudio…',
      optimizeNoCover: 'Genera o sube primero una imagen de portada.',
      optimizeSuccess: 'Optimización enviada. Los derivados aparecerán aquí al completarse.',
      consentTitle: 'Confirmar procesamiento local',
      consentDescription:
        'FileStudio procesará este archivo en tu dispositivo emparejado. Declaramos la operación y el modo antes de enviar nada.',
      consentOperationLabel: 'Operación',
      consentModeLabel: 'Modo',
      consentFileLabel: 'Archivo',
      consentFileCover: 'Portada del proyecto',
      consentConfirm: 'Autorizar y enviar',
      consentReject: 'Rechazar',
      derivativesTitle: 'Derivados generados',
      derivativesEmpty: 'Aún no hay derivados. Lanza la optimización para generar los 3 tamaños.',
      derivativeView: 'Ver',
      operationResizeLabel: 'Redimensionar imagen a 1600 / 800 / 400 px',
      jobStatus: {
        queued: 'En cola',
        processing: 'Procesando',
        completed: 'Completado',
        failed: 'Fallido',
        cancelled: 'Cancelado',
        expired: 'Caducado',
      },
      errors: {
        unavailable: 'La conversión no está disponible ahora mismo. Inténtalo más tarde.',
        limitConcurrent: 'Ya tienes 3 trabajos en curso. Espera a que termine alguno.',
        limitDaily: 'Has alcanzado tu límite diario de trabajos de conversión.',
        noCover: 'Genera o sube primero una imagen de portada.',
        notFound: 'No encontramos este proyecto.',
        pairingCodeInvalid: 'Código incorrecto. Comprueba el código que muestra el Agente Local.',
        pairingExpired: 'El código ha caducado. Genera uno nuevo en el Agente Local.',
        deviceRevoked: 'Este dispositivo se ha desvinculado. Vuelve a emparejarlo para procesar en local.',
        repairRequired: 'El Agente Local necesita reconectarse.',
        operationUnavailable: 'Esta operación no está disponible en ese modo; la hemos movido a otro procesador.',
        uploadTooLarge: 'El archivo supera el tamaño máximo para este modo de procesamiento.',
        integrityFailed: 'El resultado no pasó la verificación de integridad. Vamos a reintentarlo.',
        consentRejected: 'El procesamiento local fue rechazado en tu dispositivo. Puedes reintentarlo o elegir otro modo.',
        agentOffline: 'Tu dispositivo está desconectado. El trabajo esperará o puedes procesarlo en la nube privada.',
      },
    },
    launchPack: {
      title: 'Pack de lanzamiento',
      description:
        'Genera todos los formatos del producto en una operación y deja constancia de su procedencia. Si editas el documento después, marcamos los activos desactualizados.',
      generateButton: 'Generar pack de lanzamiento',
      regenerateButton: 'Regenerar pack',
      generating: 'Generando pack…',
      empty: 'Aún no hay pack generado. Lanza la generación para crear todos los formatos coordinados.',
      versionLabel: 'Versión {version}',
      staleBadge: 'Desactualizado',
      pendingBadge: 'En proceso',
      viewAsset: 'Abrir',
      provenanceCompositor: 'Compositor',
      provenanceOriginal: 'PDF original',
      provenanceService: 'FileStudio · nube',
      provenanceLocal: 'FileStudio · tu dispositivo',
      kinds: {
        epub: 'EPUB',
        pdf: 'PDF',
        html: 'HTML',
        markdown: 'Markdown (blog)',
        slides: 'Slides',
        image: 'Imagen',
        mobi: 'MOBI',
        azw3: 'AZW3',
        audio: 'Audio',
        video: 'Vídeo',
      },
      errors: {
        unavailable: 'No se pudo generar el pack ahora mismo. Inténtalo más tarde.',
        notFound: 'No encontramos este proyecto.',
      },
    },
    publishChannels: {
      title: 'Publicar en canales de venta',
      description:
        'Genera la ficha de producto y el copy de landing desde el propio libro, crea el borrador en Gumroad o descarga el paquete listo para subir a Hotmart.',
      kitTitle: 'Ficha de producto y copy de landing',
      generateKitButton: 'Generar ficha y copy',
      generatingKit: 'Generando…',
      sheetTab: 'Ficha de producto',
      landingTab: 'Copy de landing',
      copyButton: 'Copiar',
      copiedBadge: 'Copiado',
      draftDescriptionBadge: 'Borrador derivado del primer capítulo — revísalo antes de publicar',
      assetsLabel: 'Archivos del pack para subir',
      disclosureLabel: 'Declaración de contenido IA',
      gumroadTitle: 'Gumroad',
      gumroadDescription:
        'Crea el producto como borrador en tu cuenta de Gumroad (la API lo fuerza a borrador; lo publicas tú desde su panel).',
      gumroadDisabled: 'Canal no habilitado en este despliegue (GUMROAD_ENABLED).',
      tokenLabel: 'Token de acceso de Gumroad',
      tokenPlaceholder: 'Pega tu access token…',
      saveTokenButton: 'Conectar Gumroad',
      savingToken: 'Verificando token…',
      removeTokenButton: 'Desconectar',
      connectedBadge: 'Conectado',
      priceLabel: 'Precio (céntimos)',
      pricePlaceholder: '900',
      pushButton: 'Crear borrador en Gumroad',
      pushing: 'Creando borrador…',
      pushSuccessLabel: 'Borrador creado en Gumroad',
      modeApiBadge: 'API · borrador',
      hotmartTitle: 'Hotmart',
      hotmartDescription:
        'Hotmart no tiene API pública de creación de productos: descarga el paquete con la ficha, el copy y los archivos listos para el alta manual.',
      exportButton: 'Descargar paquete Hotmart',
      exporting: 'Preparando paquete…',
      instructionsTitle: 'Pasos para el alta manual',
      modeExportBadge: 'Export manual',
      errors: {
        unavailable: 'No se pudo completar la operación ahora mismo. Inténtalo más tarde.',
        notFound: 'No encontramos este proyecto.',
        notConfigured: 'El servidor no tiene clave de cifrado de credenciales configurada.',
        auth: 'El token de Gumroad no es válido o fue revocado.',
        validation: 'Gumroad rechazó los datos del producto. Revisa la ficha.',
        circuitOpen: 'Gumroad no responde; reintentaremos en unos segundos.',
        insufficientContent:
          'No se dispone de suficiente contenido analizado para generar un paquete comercial útil.',
      },
    },
    collaboration: {
      title: 'Colaboración editorial',
      description:
        'Invita a tu corrector y maquetador, comenta bloques concretos del libro y decide qué correcciones entran al documento.',
      openThreadsBadge: '{count} hilos abiertos',
      viewerRoleLabel: 'Tu rol',
      roleBadges: { author: 'Autor', editor: 'Corrector', designer: 'Maquetador' },
      teamTitle: 'Equipo con acceso',
      emptyTeam: 'Aún no hay colaboradores. Invita a tu corrector o maquetador con un enlace.',
      revokeButton: 'Revocar acceso',
      inviteTitle: 'Invitar colaborador',
      inviteDescription:
        'Genera un enlace de invitación con rol. El invitado lo acepta con su cuenta (o se registra gratis con ese email).',
      inviteEmailLabel: 'Email del invitado',
      inviteEmailPlaceholder: 'corrector@ejemplo.com',
      inviteRoleLabel: 'Rol',
      inviteButton: 'Generar invitación',
      invitingButton: 'Generando…',
      inviteLinkLabel: 'Enlace para compartir (caduca en 7 días)',
      copyButton: 'Copiar',
      copiedBadge: 'Copiado',
      noSeatTollNote:
        'Aceptar una invitación nunca exige plan ni pago al invitado: el producto aún no tiene facturación por asientos.',
      pendingInvitationsTitle: 'Invitaciones pendientes',
      invitationExpiresLabel: 'Caduca el {date}',
      cancelInvitationButton: 'Cancelar',
      commentsTitle: 'Comentarios por bloque',
      emptyComments: 'Todavía no hay comentarios. Cualquier rol puede comentar sobre un bloque del libro.',
      frontMatterChapter: 'Preliminares',
      commentPlaceholder: 'Comenta este bloque…',
      commentButton: 'Comentar',
      replyPlaceholder: 'Responde al hilo…',
      replyButton: 'Responder',
      resolveButton: 'Resolver hilo',
      openBadge: 'Abierto',
      resolvedBadge: 'Resuelto',
      resolvedByLabel: 'Resuelto por {name}',
      suggestionsTitle: 'Correcciones propuestas',
      emptySuggestions: 'El corrector aún no ha propuesto correcciones.',
      proposeButton: 'Proponer corrección',
      proposeSummaryPlaceholder: 'Resumen (p. ej. «Errata en el segundo párrafo»)…',
      proposeTextPlaceholder: 'Texto corregido del bloque…',
      proposeSubmitButton: 'Enviar propuesta',
      proposingButton: 'Enviando…',
      suggestionStatusBadges: { pending: 'Pendiente', accepted: 'Aceptada', rejected: 'Rechazada' },
      decidedByLabel: 'Decidido por {name}',
      acceptButton: 'Aceptar',
      rejectButton: 'Rechazar',
      wsTeamTitle: 'Equipo',
      wsMembersOne: '1 miembro',
      wsOpenThreadsOne: '1 hilo abierto',
      wsPendingSuggestionsOne: '1 sugerencia pendiente',
      wsMembers: '{count} miembros',
      wsOpenThreads: '{count} hilos abiertos',
      wsPendingSuggestions: '{count} sugerencias pendientes',
      wsSummaryLabel: 'Resumen de colaboración',
      wsInviteCta: 'Invitar colaborador',
      wsSoloTeam: 'Trabajas solo en este proyecto.',
      wsMemberMenu: 'Acciones de {name}',
      wsInviteDialogTitle: 'Invitar colaborador',
      wsInviteDialogClose: 'Cerrar',
      wsInviteCancel: 'Cancelar',
      wsRoleEditorHint: 'Puede comentar y proponer correcciones.',
      wsRoleDesignerHint: 'Puede comentar y colaborar en decisiones de diseño.',
      wsInviteEmailInvalid: 'Introduce un correo electrónico válido.',
      wsInviteCreated: 'Invitación creada. Comparte el enlace con la persona invitada.',
      wsLinkCopied: 'Enlace copiado',
      wsCopyLink: 'Copiar enlace',
      wsAllChapters: 'Todos los capítulos',
      wsChapterFilter: 'Capítulo',
      wsReaderLabel: 'Texto del capítulo',
      wsReaderHint: 'Selecciona un párrafo para ver sus comentarios o abrir un hilo.',
      wsReaderAllNote: 'Mostrando solo los párrafos con comentarios. Elige un capítulo para leerlo completo.',
      wsReaderEmpty: 'Este capítulo no tiene texto comentable.',
      wsCommentOnBlock: 'Comentar',
      wsBlockComments: '{count} comentarios',
      wsReviewTabs: 'Revisión',
      wsTabComments: 'Comentarios',
      wsTabSuggestions: 'Sugerencias',
      wsFilterAll: 'Todos',
      wsFilterOpen: 'Abiertos',
      wsFilterResolved: 'Resueltos',
      wsFilterPending: 'Pendientes',
      wsFilterDecided: 'Decididas',
      wsNoOpenComments: 'No hay comentarios abiertos.',
      wsNoResolvedComments: 'No hay comentarios resueltos.',
      wsNoComments: 'No hay comentarios.',
      wsNoPendingSuggestions: 'No hay sugerencias pendientes.',
      wsNoSuggestions: 'Aún no hay sugerencias.',
      wsReplyCount: '{count} respuestas',
      wsReply: 'Responder',
      wsNewCommentPlaceholder: 'Escribe un comentario…',
      wsSendComment: 'Enviar comentario',
      wsViewInChapter: 'Ver en capítulo',
      wsResolved: 'Resuelto',
      wsBlockThreadsHeading: 'Hilos de este párrafo',
      wsCloseBlock: 'Quitar selección',
      wsBefore: 'Antes',
      wsAfter: 'Después',
      wsStaleNotice: 'El contenido ha cambiado desde que se creó esta sugerencia.',
      wsDecisionQueue: 'Pendientes de tu decisión',
      wsSuggestionIn: 'En {chapter}',
      wsProposeCorrection: 'Proponer corrección',
      wsProposeCancel: 'Cancelar',
      wsNoChangeDetail: 'Sin detalle de cambios.',
      wsYourRole: 'Tu rol',
      wsCapabilityAuthor: 'Gestionas el equipo, resuelves hilos y decides las sugerencias.',
      wsCapabilityEditor: 'Comentas y propones correcciones; el autor decide.',
      wsCapabilityDesigner: 'Comentas y colaboras en las decisiones de diseño.',
      wsFixedPdfNotice: 'Este documento es un PDF de diseño fijo: no tiene bloques de texto que comentar. El equipo y las invitaciones siguen disponibles.',
      wsTeamToggle: 'Mostrar equipo',
      wsReviewToggle: 'Mostrar revisión',
      wsOpenProject: 'Abrir proyecto',
      wsCollabRouteTitle: 'Colaboración',
      wsStatusOpen: 'Abierto',
      wsPendingStatus: 'Pendiente',
      invite: {
        title: 'Invitación de colaboración',
        description: 'Te han invitado a colaborar en un proyecto de Anclora Talent.',
        roleLabel: 'Rol asignado',
        acceptButton: 'Aceptar invitación',
        acceptingButton: 'Aceptando…',
        acceptedTitle: 'Invitación aceptada',
        acceptedDescription: 'Ya formas parte del equipo del proyecto. Sin planes ni pagos: el acceso es directo.',
        goToDashboardButton: 'Ir al panel',
      },
      errors: {
        unavailable: 'No se pudo completar la operación ahora mismo. Inténtalo más tarde.',
        forbidden: 'Tu rol no permite esta acción.',
        notFound: 'No encontramos el proyecto o el elemento.',
        invalid: 'Revisa los datos: faltan campos o no son válidos.',
        invalidEmail: 'El email de la invitación no es válido.',
        invalidRole: 'El rol de la invitación no es válido.',
        alreadyCollaborator: 'Ese email ya forma parte del equipo del proyecto.',
        expired: 'La invitación ha caducado. Pide una nueva al autor.',
        emailMismatch: 'Esta invitación es para otro email. Entra con la cuenta invitada.',
        alreadyAccepted: 'Esta invitación ya fue aceptada por otra cuenta.',
        stale: 'El documento cambió desde que se propuso la corrección; la propuesta ya no aplica.',
      },
    },
    history: {
      title: 'Historial de versiones',
      description:
        'Cada versión guarda una copia completa del documento. Compara dos versiones para ver qué cambió por capítulo o restaura una anterior sin perder el historial.',
      saveVersionButton: 'Guardar versión',
      savingVersion: 'Guardando versión…',
      empty: 'Aún no hay versiones guardadas. Se crean al guardar capítulos, reimportar o con «Guardar versión».',
      versionLabel: 'Versión {version}',
      sourceManualSave: 'Guardado',
      sourceReimport: 'Reimportación',
      sourceRestore: 'Restauración',
      compareFrom: 'Desde',
      compareTo: 'Hasta',
      compareButton: 'Comparar',
      comparing: 'Comparando…',
      selectVersions: 'Elige dos versiones distintas para comparar.',
      diffEmpty: 'No hay cambios entre estas versiones.',
      diffSummary: '{added} añadidos · {removed} eliminados · {changed} modificados · {moved} movidos',
      metadataChangedBadge: 'Metadatos modificados',
      changeAdded: 'Añadido',
      changeRemoved: 'Eliminado',
      changeChanged: 'Modificado',
      changeMoved: 'Movido',
      unchaptered: 'Sin capítulo',
      restoreButton: 'Restaurar',
      restoring: 'Restaurando…',
      currentBadge: 'Actual',
      summaryHeading: 'Resumen de cambios',
      chaptersLabel: 'Capítulos',
      metadataLabel: 'Metadatos',
      metadataUnchanged: 'Sin cambios',
      noChanges: 'Sin cambios',
      initialVersionNote: 'Esta es la versión inicial: no hay una versión anterior con la que comparar.',
      comparisonHeading: 'Comparativa de cambios principales',
      actionsHeading: 'Acciones de versión',
      actionsSubtitle: 'Gestiona esta versión de tu publicación',
      restoreDesc: 'Vuelve a esta versión como la principal',
      saveDesc: 'Genera una nueva versión con los cambios actuales',
      compareWithOtherAction: 'Comparar con otra versión',
      compareWithOtherDesc: 'Elige dos versiones para ver las diferencias',
      currentVersionNote: 'Esta ya es la versión actual.',
      errors: {
        unavailable: 'No se pudo completar la operación. Inténtalo más tarde.',
        notFound: 'No encontramos esta versión.',
        unchanged: 'No hay cambios desde la última versión guardada.',
      },
    },
    coverDesignSurface: {
      noSelection: 'Selecciona un elemento del lienzo para editar sus propiedades.',
      multiSelection: 'Varios elementos seleccionados.',
      addVerticalGuideLabel: 'Añadir guía vertical',
      addHorizontalGuideLabel: 'Añadir guía horizontal',
      removeGuideLabel: 'Quitar guía (doble clic)',
      clearGuidesLabel: 'Limpiar guías',
      templatesLabel: 'Plantillas',
      fields: {
        title: 'Título',
        subtitle: 'Subtítulo',
        author: 'Autor',
        body: 'Sinopsis',
        authorBio: 'Biografía del autor',
        addFieldButtonLabel: 'Añadir campo',
      },
      text: {
        contentLabel: 'Contenido',
        fontFamilyLabel: 'Tipografía',
        fontSizeLabel: 'Tamaño',
        boldLabel: 'Negrita',
        italicLabel: 'Cursiva',
        underlineLabel: 'Subrayado',
        colorLabel: 'Color',
        alignLeftLabel: 'Alinear a la izquierda',
        alignCenterLabel: 'Centrar',
        alignRightLabel: 'Alinear a la derecha',
        alignJustifyLabel: 'Justificar',
        verticalAlignLabel: 'Alineación vertical',
        verticalAlignTopLabel: 'Arriba',
        verticalAlignMiddleLabel: 'Centro',
        verticalAlignBottomLabel: 'Abajo',
        letterSpacingLabel: 'Espaciado entre letras',
        lineHeightLabel: 'Interlineado',
        textTransformLabel: 'Mayúsculas/minúsculas',
        textTransformNone: 'Normal',
        textTransformUppercase: 'MAYÚSCULAS',
        textTransformLowercase: 'minúsculas',
        opacityLabel: 'Opacidad',
        widthLabel: 'Ancho',
        heightLabel: 'Alto',
        xLabel: 'X',
        yLabel: 'Y',
        rotationLabel: 'Rotación',
      },
      image: {
        replaceLabel: 'Reemplazar imagen',
        useAsBackgroundLabel: 'Usar como fondo',
        uploadLabel: 'Subir imagen',
        fitLabel: 'Ajuste',
        fitCover: 'Cubrir',
        fitContain: 'Contener',
        fitFill: 'Estirar',
        opacityLabel: 'Opacidad',
        grayscaleLabel: 'Blanco y negro',
        brightnessLabel: 'Brillo',
        contrastLabel: 'Contraste',
        saturationLabel: 'Saturación',
        resetFiltersLabel: 'Restablecer ajustes',
        xLabel: 'X',
        yLabel: 'Y',
        widthLabel: 'Ancho',
        heightLabel: 'Alto',
        rotationLabel: 'Rotación',
      },
      shape: {
        fillLabel: 'Relleno',
        strokeLabel: 'Borde',
        strokeWidthLabel: 'Grosor del borde',
        opacityLabel: 'Opacidad',
        xLabel: 'X',
        yLabel: 'Y',
        widthLabel: 'Ancho',
        heightLabel: 'Alto',
        rotationLabel: 'Rotación',
      },
      background: {
        label: 'Fondo',
        transparent: 'Sin fondo',
        solid: 'Sólido',
        gradient: 'Degradado',
        image: 'Imagen',
        gradientAngleLabel: 'Ángulo',
        addColorStopButton: 'Añadir color',
        removeColorStopButton: 'Quitar color',
        opacityLabel: 'Opacidad',
        fitLabel: 'Ajuste',
        fitCover: 'Rellenar',
        fitContain: 'Ajustar',
        fitOriginal: 'Original',
        scaleLabel: 'Escala',
        rotationLabel: 'Rotación',
        positionXLabel: 'X',
        positionYLabel: 'Y',
        centerLabel: 'Centrar imagen',
        resetFrameLabel: 'Restablecer fondo',
        convertToImageLabel: 'Convertir en capa',
        centerHint: 'Centra la imagen dentro de la portada manteniendo la escala actual.',
        resetHint: 'Restaura la posición, la escala y el encuadre iniciales de la imagen de fondo.',
        convertHint: 'Convierte el fondo en una capa de imagen normal que puede ordenarse con el resto de elementos.',
        layerSectionLabel: 'Capa',
        replaceImageLabel: 'Sustituir imagen',
        imageImportHint: 'Solo cambia la imagen de la capa de fondo. El resto de las capas se conserva sin modificar.',
        offCanvasHint: 'La imagen está fuera de la portada. Restablece el encuadre.',
        grayscaleLabel: 'Blanco y negro',
      },
      colorPicker: {
        customLabel: 'Personalizado',
        recentLabel: 'Recientes',
        paletteLabel: 'Paleta',
        brandColorsLabel: 'Colores de marca',
        hexLabel: 'Hex',
      },
      layers: {
        title: 'Capas',
        emptyLabel: 'Aún no hay elementos en el lienzo.',
        renameLabel: 'Renombrar',
        showLabel: 'Mostrar',
        hideLabel: 'Ocultar',
        lockLabel: 'Bloquear',
        unlockLabel: 'Desbloquear',
        duplicateLabel: 'Duplicar',
        deleteLabel: 'Eliminar capa',
        moveUpLabel: 'Subir una posición',
        moveDownLabel: 'Bajar una posición',
        bringToFrontLabel: 'Traer al frente',
        coverBackgroundLabel: 'Fondo de portada',
        backCoverBackgroundLabel: 'Fondo de contraportada',
        roleBackBody: 'Texto de contraportada',
        sendToBackLabel: 'Enviar al fondo',
        untitledText: 'Texto',
        untitledImage: 'Imagen',
        untitledShape: 'Forma',
        roleTitle: 'Título',
        roleSubtitle: 'Subtítulo',
        roleAuthor: 'Autor',
        roleBody: 'Cuerpo',
        roleAuthorBio: 'Biografía del autor',
        backgroundImage: 'Imagen de fondo',
        lineLabel: 'Línea',
        iconLabel: 'Icono',
        overlayLabel: 'Superposición',
      },
      workspace: {
        elements: 'Elementos',
        text: 'Texto',
        images: 'Imágenes',
        shapes: 'Formas',
        lines: 'Líneas',
        icons: 'Iconos',
        backgrounds: 'Fondos',
        templates: 'Plantillas',
        viewAllTemplates: 'Ver todas',
        importCover: 'Importar portada',
        importBackCover: 'Importar contraportada',
        importCoverHint: 'Reemplaza el diseño de portada y elimina las capas actuales. La imagen importada quedará como una portada plana.',
        importBackCoverHint: 'Reemplaza el diseño de contraportada y elimina las capas actuales. La imagen importada quedará como una contraportada plana.',
        importCoverJsonHint: 'Importa solo la sección de portada de este JSON y reemplaza el diseño y las capas actuales. La contraportada no cambia.',
        importBackCoverJsonHint: 'Importa solo la sección de contraportada de este JSON y reemplaza el diseño y las capas actuales. La portada no cambia.',
        replaceImportedCoverConfirm: 'Esto reemplazará el diseño actual por una imagen plana y eliminará sus capas editables. ¿Continuar?',
        lowResImageWarning: 'Resolución baja: {width} × {height}px. La imagen se ha importado igualmente.',
        lowResCoverWarning: 'Resolución baja: {width} × {height}px. La portada se ha importado igualmente.',
        templateLabel: 'Plantilla editorial',
        selectTemplate: 'Seleccionar plantilla',
        canvasLabel: 'Lienzo de portada',
        backCanvasLabel: 'Lienzo de contraportada',
        properties: 'Propiedades',
        layers: 'Capas',
        manageLayers: 'Abrir administrador de capas',
        canvasOptions: 'Vista y guías',
        alignObjects: 'Alinear objetos',
        emptyTitle: 'Nada seleccionado',
        emptyHint: 'Selecciona un elemento del lienzo o de la lista de capas para editar sus propiedades.',
        preview: 'Vista previa',
        backToEditor: 'Volver al editor',
        save: 'Guardar',
        fitToArea: 'Ajustar al área',
        zoomOut: 'Alejar',
        zoomIn: 'Acercar',
        layerCount: '{count} capas',
        layerCountOne: '1 capa',
        moreOptions: 'Opciones de capa',
        drag: 'Arrastrar',
        sectionSpacing: 'Espaciado',
        sectionAppearance: 'Aspecto',
        sectionLayering: 'Orden',
        groupLabel: 'Agrupar',
        ungroupLabel: 'Desagrupar',
        distributeHorizontalLabel: 'Distribuir horizontalmente',
        distributeVerticalLabel: 'Distribuir verticalmente',
        selectionCountLabel: 'objetos seleccionados',
        flipHorizontalLabel: 'Voltear horizontalmente',
        flipVerticalLabel: 'Voltear verticalmente',
        groupDefaultName: 'Grupo',
        sectionArrange: 'Alinear',
        sectionGroup: 'Grupo',
        sectionPosition: 'Posición y tamaño',
        basicModeLabel: 'Básico',
        professionalModeLabel: 'Profesional',
        importEditableJson: 'Importar JSON',
        exportEditableJson: 'Exportar JSON',
        exportPng: 'Exportar PNG',
        exportPngSuccess: 'PNG exportado.',
        exportPngError: 'No se pudo exportar el PNG. Comprueba las imágenes del diseño e inténtalo de nuevo.',
        jsonExported: 'Diseño exportado.',
        jsonImportError: 'No se pudo importar el diseño JSON.',
        jsonImported: 'Diseño JSON importado en esta superficie.',
        jsonImportPartialSave: 'La portada se guardó, pero falló la contraportada. Vuelve a importar el archivo para completar el guardado.',
        preflightLabel: 'Revisión orientativa',
        preflightDisclaimer: 'Avisos orientativos; no certifican preparación para imprenta ni sustituyen un perfil de producción.',
        preflightClear: 'No se han encontrado avisos con las comprobaciones orientativas actuales.',
      },
      origin: {
        promptTitle: '¿Cómo quieres empezar?',
        useOriginalLabel: 'Usar portada original',
        useOriginalDescription: 'Usa la página tal como está en el documento original, sin añadir nada encima.',
        editAsBaseLabel: 'Editar como base',
        editAsBaseDescription: 'Parte de la página original y añade elementos encima sin modificar el archivo original.',
        createNewLabel: 'Crear nueva',
        createNewDescription: 'Empieza desde cero o desde una plantilla, sin usar la página original.',
        chooseTemplateLabel: 'Elegir plantilla',
        chooseTemplateDescription: 'Abre el editor para elegir un diseño de portada prediseñado.',
        createFromScratchLabel: 'Empezar en blanco',
        createFromScratchDescription: 'Abre el editor con un lienzo vacío para diseñar la portada desde cero.',
        rasterizingLabel: 'Preparando la página original…',
        rasterizationError: 'No se pudo leer el PDF original. Puedes continuar en el editor sin usar esa página o volver a intentarlo.',
        continueWithoutChoiceLabel: 'Volver al editor sin elegir',
        resetToOriginalLabel: 'Restablecer a la portada original',
        resetToOriginalConfirm: 'Esto eliminará todos los elementos añadidos y volverá a la página original. ¿Continuar?',
        resetToTemplateConfirm: 'Esto reemplazará el diseño actual con la plantilla seleccionada. ¿Continuar?',
        syncFromMetadataLabel: 'Actualizar desde metadatos',
        syncFromMetadataConfirm: 'Esto reemplazará el texto actual con el valor detectado en los metadatos del documento. ¿Continuar?',
      },
      toolbar: {
        undoLabel: 'Deshacer',
        redoLabel: 'Rehacer',
        snappingLabel: 'Ajuste automático',
        safeAreaLabel: 'Área segura',
        rulersLabel: 'Reglas',
        bleedLabel: 'Sangrado (3 mm)',
        gridLabel: 'Cuadrícula',
        objectAlignmentLabel: 'Alineación del objeto',
        objectAlignLeftLabel: 'Alinear objeto a la izquierda',
        objectAlignCenterHorizontalLabel: 'Centrar objeto horizontalmente',
        objectAlignRightLabel: 'Alinear objeto a la derecha',
        objectAlignTopLabel: 'Alinear objeto arriba',
        objectAlignCenterVerticalLabel: 'Centrar objeto verticalmente',
        objectAlignBottomLabel: 'Alinear objeto abajo',
        disableSnapHelp: 'Mantén Alt/Option durante el arrastre para desactivar el ajuste temporalmente.',
        zoomOutLabel: 'Alejar',
        zoomInLabel: 'Acercar',
        zoomFitLabel: 'Ajustar a la ventana',
        closeLabel: 'Cerrar',
      },
      studio: {
        basicModeLabel: 'Editor básico',
        advancedModeLabel: 'Editor avanzado',
        mobileAdvancedNotice: 'El editor avanzado está optimizado para pantallas grandes. En este dispositivo, algunas acciones pueden ser más cómodas en el editor básico.',
        backToBasicButton: 'Volver al editor básico',
        savingLabel: 'Guardando…',
        savedLabel: 'Guardado',
        saveErrorLabel: 'Error al guardar',
        saveFinalButton: 'Guardar diseño final',
        finalStatusLabel: 'Diseño finalizado',
      },
    },
  },
  en: {
    shell: {
      brand: 'Anclora Talent',
      navLabel: 'Primary navigation',
      navDashboard: 'Dashboard',
      navNewProject: 'New project',
      navCancel: 'Cancel',
      navProjects: 'My projects',
      topbarEyebrow: 'App shell',
      topbarTitle: 'Personal editorial workspace',
      topbarSubtitle: 'Your editorial projects, all in one place.',
      mobileMenuLabel: 'Open navigation',
      themeLabel: 'Theme',
      localeLabel: 'Language',
      themeDark: 'Dark',
      themeLight: 'Light',
      localeSpanish: 'ES',
      localeEnglish: 'EN',
      userMenuLabel: 'Account',
      userMenuEyebrow: 'TALENT USER',
      userMenuProfile: 'Profile',
      userMenuSettings: 'Settings',
      userMenuUnavailable: 'Coming soon',
      signOut: 'Sign out',
      signingOut: 'Signing out…',
    },
    settings: {
      eyebrow: 'SETTINGS',
      title: 'Account settings',
      accessMethodsTitle: 'Access methods',
      accessMethodsDescription: 'Choose how you sign in to Talent. Your projects belong to your account and do not change when you link or unlink a method.',
      identityLabel: 'Anclora Identity',
      identityLinked: 'Linked',
      identityNotLinked: 'Not linked',
      linkedAs: 'Linked as',
      linkButton: 'Link Anclora Identity',
      linking: 'Connecting…',
      unlinkButton: 'Unlink',
      unlinking: 'Unlinking…',
      unlinkConfirm: 'Unlink Anclora Identity from this account? You will keep signing in with your local password.',
      unavailable: 'Anclora Identity is not available in this environment.',
      passwordLabel: 'Local password',
      passwordSet: 'Set',
      passwordNotSet: 'Not set',
      passwordHint: 'Your account has no password: Anclora Identity is your only access method.',
      setPasswordLink: 'Set a password by e-mail',
      lastMethodTitle: 'Last access method',
      lastMethod: 'You cannot unlink Anclora Identity because it is your only access method. Set a local password first.',
      linkedOk: 'Anclora Identity linked to your account.',
      unlinkedOk: 'Anclora Identity unlinked.',
      errorTitle: 'Access notice',
      errors: {
        link_conflict: 'That Anclora Identity account is already linked to another Talent user.',
        unlink: 'The operation could not be completed. Please try again.',
        load: 'Could not load the state of your access methods.',
      },
    },
    auth: {
      email: 'Email',
      password: 'Password',
      fullName: 'Full name',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      signIn: 'Sign in',
      signingIn: 'Signing in…',
      forgotPassword: 'Forgot your password?',
      forgotPasswordTitle: 'Recover your password',
      forgotPasswordDescription:
        'Enter your email and, if an account exists, we will send a reset link.',
      sendRecoveryEmail: 'Send recovery link',
      sendingRecoveryEmail: 'Sending link…',
      recoveryRequestAccepted:
        'If an account exists for that email, you will receive a recovery link. Check spam too.',
      recoveryUnavailable: 'Password recovery is unavailable right now. Try again later.',
      recoveryRequestFailed: 'We could not process the request. Please try again.',
      backToSignIn: 'Back to sign in',
      resetPasswordTitle: 'Create a new password',
      resetPasswordDescription: 'Choose a new password to access your account again.',
      newPassword: 'New password',
      confirmPassword: 'Repeat password',
      resetPassword: 'Save new password',
      resettingPassword: 'Saving password…',
      passwordResetSuccess: 'Password updated. You can now sign in.',
      passwordResetError: 'Could not update the password. Request a new link.',
      invalidResetToken: 'This link has expired or has already been used.',
      passwordMismatch: 'Passwords do not match.',
      noAccount: "Don't have an account?",
      signUp: 'Sign up',
      createAccount: 'Create account',
      creatingAccount: 'Creating account…',
      haveAccount: 'Already have an account?',
      passwordRequirements: 'At least 8 characters, with one letter and one number',
      socialAccess: 'Social access',
      google: 'Google',
      github: 'GitHub',
      socialComingSoon: 'Coming soon',
      identityContinue: 'Continue with Anclora Identity',
      identityConnecting: 'Connecting…',
      identityNoticeTitle: 'Anclora Identity notice',
      identityNoAccount: "Don't have an account yet?",
      identityRegister: 'Create account',
      localAccess: 'Local access',
      identityErrors: {
        email_in_use: 'A local account with that email already exists. For security it is not linked automatically: sign in with your local access and link Anclora Identity from Settings → Access methods.',
        email_unverified: 'Verify your email in Anclora Identity before signing in.',
        retry: 'The authentication session expired or is invalid. Please try again.',
        exchange: 'Could not complete the exchange with Anclora Identity.',
        unavailable: 'Anclora Identity is not available right now.',
        link_conflict: 'That Anclora Identity account is already linked to another Talent user.',
        link_session: 'Sign in to Talent before linking Anclora Identity.',
      },
      oauthCancelled: 'You cancelled signing in with {provider}.',
      oauthInvalidState: 'The sign-in request with {provider} has expired or is not valid.',
      oauthError: 'Could not complete signing in with {provider}.',
      legalPrefix: 'By continuing, you accept the',
      terms: 'Terms of service',
      legalMiddle: 'and the',
      privacy: 'Privacy policy',
      legalSuffix: 'of Anclora Talent.',
      error: 'Incorrect email or password',
      emailInUse: 'An account with this email already exists',
      invalidEmail: 'Enter a valid email address.',
      invalidPassword: 'Use at least 8 characters, one letter and one number.',
      invalidFullName: 'Enter your full name.',
      registerError: 'Could not create the account. Please try again.',
    },
    editor: {
      deviceMobile: 'Mobile view',
      deviceTablet: 'Tablet view',
      deviceDesktop: 'Desktop view',
      singlePageMode: 'Single-page mode',
      doublePageMode: 'Two-page mode',
      doublePageModeUnavailable: 'Two-page mode is unavailable in a narrow viewport',
      inlineUnavailable: 'Place the cursor inside a word or select text',
      blockUnavailable: 'Place the cursor in a text paragraph or select text',
      fontFamily: 'Font family',
      fontSearch: 'Search fonts…',
      fontSize: 'Font size',
      textColor: 'Text color',
      colorDefault: 'Default',
      bold: 'Bold',
      italic: 'Italic',
      strike: 'Strikethrough',
      alignLeft: 'Align left',
      alignCenter: 'Align center',
      alignRight: 'Align right',
      alignJustify: 'Justify',
      bulletList: 'Bulleted list',
      orderedList: 'Numbered list',
      insertImage: 'Insert image (click to choose a file or paste a URL)',
      insertPageBreak: 'Insert page break (Ctrl+Shift+Enter)',
      removePageBreak: 'Remove the first page break below the cursor',
      undo: 'Undo',
      redo: 'Redo',
      placeholder: 'Start writing your masterpiece…',
      bulletDisc: 'Solid dot',
      bulletCircle: 'Circle',
      bulletSquare: 'Square',
      bulletDiamond: 'Diamond',
      bulletArrow: 'Arrow',
      bulletCheck: 'Check mark',
      chapterPrevious: 'Previous chapter (Ctrl+←)',
      chapterNext: 'Next chapter (Ctrl+→)',
      pagePrevious: 'Previous page (Alt+↑ or Page Up)',
      pageNext: 'Next page (Alt+↓ or Page Down)',
      zoomOut: 'Zoom out',
      zoomIn: 'Zoom in',
      closeEditor: 'Close editor (Esc)',
      saved: 'Saved',
      close: 'Close',
      cancel: 'Cancel',
      saving: 'Saving…',
      save: 'Save',
      unsavedChanges: 'You have unsaved changes.\n\nSave them before closing?',
    },
    landing: {
      eyebrow: 'Anclora Talent',
      headline: 'Turn your manuscript into a publication-ready book.',
      subheadline:
        'Write or import, typeset, design covers, and export to PDF, EPUB, or DOCX from a single editorial studio.',
      heroTrust: '100% your copyright · No credit card required · PDF, EPUB & Word exports',
      heroSecondaryCta: 'Explore workflow',
      heroCollageCoverLabel: 'Cover Studio',
      heroCollageEditorLabel: 'Chapter Editor',
      heroCollageSpreadLabel: 'Back cover & spread',
      nav: {
        features: 'Features',
        studio: 'Studio',
        showcase: 'Showcase',
        useCases: 'Audiences',
        pricing: 'Access',
        faq: 'FAQ',
        signIn: 'Sign in',
        signUp: 'Create account',
        dashboard: 'Go to dashboard',
        toggleTheme: 'Toggle theme',
        toggleLocale: 'Change language',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
      },
      productStory: {
        eyebrow: 'Editorial Workflow',
        title: 'From manuscript to finished book in one place',
        description:
          'No fragmented tools: live typography writing, physical double-page inspection, and precision cover design.',
        frontLabel: 'Front Cover',
        backLabel: 'Back Cover',
        viewLabel: 'View:',
        moments: [
          {
            id: 'editor',
            badge: '01 · Writing & Typography',
            title: 'Live typographic composition workshop',
            description:
              'Write or import your manuscript with smart chapter detection. Control typefaces, hierarchies, and proportional margins in real time.',
            pills: [
              'Dynamic chapters',
              'Text hierarchy',
              'Proportional margins',
              'Clean rich-text editing',
            ],
            imageDark: '/landing/features/editor-preview-dark.png',
            imageLight: '/landing/features/editor-preview-light.png',
            altDark:
              'Chapter editor in Anclora Talent displaying Chapter I of Atlas of Memory (dark theme)',
            altLight:
              'Chapter editor in Anclora Talent displaying Chapter I of Atlas of Memory (light theme)',
          },
          {
            id: 'spread',
            badge: '02 · Real Double Spread',
            title: 'Physical spread inspection before print',
            description:
              'Experience the physical book reading pace with facing pages. Automatic folios, balanced white space, and visual layout without surprises.',
            pills: [
              'Facing double spread',
              'Automatic folios',
              'Visual margin tuning',
              'Reading inspection',
            ],
            imageDark: '/landing/features/preview-spread-dark.png',
            imageLight: '/landing/features/preview-spread-light.png',
            altDark:
              'Open double spread viewer of Atlas of Memory (dark theme)',
            altLight:
              'Open double spread viewer of Atlas of Memory (light theme)',
          },
          {
            id: 'cover',
            badge: '03 · Cover Studio',
            title: 'Integral front and back cover design',
            description:
              'Editorial canvas to compose front and back covers. Integrate high-resolution art, calibrate typography, and prepare the final file for distribution.',
            pills: [
              'Front and back canvas',
              'Editorial typography',
              'High resolution',
              'Multi-format export',
            ],
            imageDark: '/landing/features/cover-studio-dark.png',
            imageLight: '/landing/features/cover-studio-light.png',
            altDark:
              'Front cover studio of Atlas of Memory in Anclora Talent (dark theme)',
            altLight:
              'Front cover studio of Atlas of Memory in Anclora Talent (light theme)',
            backImageDark: '/landing/features/cover-studio-back-dark.png',
            backImageLight: '/landing/features/cover-studio-back-light.png',
            backAltDark:
              'Back cover studio of Atlas of Memory in Anclora Talent (dark theme)',
            backAltLight:
              'Back cover studio of Atlas of Memory in Anclora Talent (light theme)',
            hasBackCoverToggle: true,
          },
        ],
      },
      useCasesEyebrow: 'Who Anclora Talent is For',
      useCasesTitle: 'Designed for those who respect the value of the printed word',
      useCasesDescription:
        'Whatever the scale of your publishing project, you have the right infrastructure.',
      useCases: [
        {
          title: 'Independent Authors',
          role: 'Self-Publishing',
          description:
            'Take complete control of your work without forfeiting rights or relying on costly external typesetting services.',
          points: [
            'Total creative autonomy',
            'Direct export to printers and stores',
            'Zero royalties or commission fees',
          ],
        },
        {
          title: 'Independent Publishers',
          role: 'Presses & Boutiques',
          description:
            'Streamline catalog production with rigorous design standards and reduced turnaround times.',
          points: [
            'Structured chapter workflow',
            'Consistent series templates',
            'Standardized exports',
          ],
        },
        {
          title: 'Corporate & Academic Teams',
          role: 'Technical Publishing',
          description:
            'Transform extensive reports, handbooks, or white papers into distinguished editorial documents.',
          points: [
            'High visual impact documents',
            'Export ready for internal or public distribution',
            'Direct Word manuscript import',
          ],
        },
      ],
      pricingEyebrow: 'Transparent Access',
      pricingTitle: 'Start publishing today',
      pricingDescription:
        'Full access to essential typesetting and export tools during the current release phase.',
      pricingPlanName: 'Creator Plan',
      pricingPrice: 'Free',
      pricingCadence: 'during current phase',
      pricingFeaturesTitle: 'Everything you need for your book:',
      pricingCta: 'Create free account',
      pricingFootnote:
        'No credit card required. No lock-in. You retain 100% of your copyright.',
      pricingFeatures: [
        'Unlimited editorial projects',
        'Clean export to PDF, EPUB, DOCX & HTML',
        'Front & back cover design studio',
        '100% your rights, no watermark or lock-in',
      ],
      faqEyebrow: 'Frequently Asked Questions',
      faqTitle: 'Everything you need to know before starting',
      faqDescription:
        'Clear answers regarding ownership, formats, importing, and the Anclora Talent workflow.',
      faqItems: [
        {
          question: 'Do I retain full copyright of my work?',
          answer:
            'Absolutely yes. Anclora Talent claims no copyrights, commercial rights, or royalties over your writing or designs. Everything you produce remains 100% yours.',
        },
        {
          question: 'What formats can I export my books into?',
          answer:
            'You can export into high-resolution print-ready PDF, standard EPUB 3 for e-readers (Kindle, Kobo, Apple Books), Microsoft Word DOCX, and clean HTML without redundant styles.',
        },
        {
          question: 'Can I import manuscripts already written in Word?',
          answer:
            'Yes. Anclora Talent allows importing DOCX and PDF documents with smart chapter detection, keeping your text clean and ready for typesetting.',
        },
        {
          question: 'How does the cover design studio work?',
          answer:
            'You get an integrated design canvas with millimeter precision to compose front and back covers, position typography, and arrange artwork without needing third-party software.',
        },
        {
          question: 'Is there any cost to register or export files?',
          answer:
            'During the current phase, registering for the Creator Plan is completely free, requires no credit card, and includes full exports with zero watermarks.',
        },
      ],
      finalEyebrow: 'Begin Your Book',
      finalTitle: 'Elevate your manuscript to the editorial standard it deserves.',
      finalNote:
        'Start with your own account, create your first project, and work from a base that already communicates clarity, consistency, and real output.',
      finalCtaButton: 'Create free account',
      finalCtaSecondary: 'Sign in',
    },
    dashboard: {
      workspaceCount: '{count} projects',
      workspaceEmptyTitle: 'Your next story starts here',
      workspaceEmptyDescription: 'Create a project to shape your next publication.',
      workspaceNoResults: 'No matching projects',
      workspaceNoResultsDescription: 'Try another search or change the status filter.',
      workspaceError: 'Unable to load projects',
      workspaceErrorDescription: 'Please try again in a moment.',
      workspaceRetry: 'Try again',
      workspaceLoading: 'Loading projects',
      workspaceGrid: 'Grid view',
      workspaceList: 'List view',
      workspaceActivity: 'Recent activity',
      workspaceUpdated: 'Project updated',
      workspaceViewAll: 'View all',
      workspaceNoActivity: 'Your latest edits will appear here.',
      workspaceQuote: 'Good ideas need a place of their own.',
      workspaceManuscript: 'Editorial project',
      workspaceLastEdited: 'Last edited',
      eyebrow: 'Dashboard',
      title: 'Your editorial projects, all in one place.',
      activeProjectsOne: '{count} active project',
      activeProjectsMany: '{count} active projects',
      createProject: 'Create new project',
      sectionEyebrow: 'My projects',
      sectionTitle: 'Individual editorial base',
      sectionNewProject: 'New project',
      loadMore: 'Load more',
      projectsModalTitle: 'My projects',
      projectsModalClose: 'Close',
      projectsModalCountOne: '{count} active project',
      projectsModalCountMany: '{count} active projects',
      projectsTableTitle: 'Title',
      projectsTableSubtitle: 'Subtitle',
      projectsTableAuthor: 'Author',
      projectsTableCreated: 'Created',
      projectsTableUpdated: 'Updated',
      projectsTablePages: 'Pages',
      projectsTableChapters: 'Chapters',
      projectsTableStatus: 'Status',
      projectsTableActions: 'Actions',
      projectsTableEmptyTitle: 'No projects yet.',
      projectsTableEmptyDescription: 'Create the first one from the dashboard to see it here.',
      projectsTablePageStatus: 'Page {page} of {total}',
      projectsTablePrevious: 'Previous',
      projectsTableNext: 'Next',
      projectsStatusDraft: 'Draft',
      projectsStatusActive: 'Active',
      projectsSearchLabel: 'Search projects',
      projectsSearchPlaceholder: 'Title, author or document',
      projectsSearchClear: 'Clear search',
      projectsSortLabel: 'Sort by',
      projectsSortRecent: 'Most recent',
      projectsSortOldest: 'Oldest',
      projectsSortTitle: 'Title',
      projectsStatusFilterLabel: 'Filter by status',
      projectsStatusFilterAll: 'All statuses',
      projectsResultCount: '{count} results',
      projectsDuplicateTitle: 'Duplicate title ·',
      emptyEyebrow: 'Initial state',
      emptyFallbackEyebrow: 'Degraded mode',
      emptyTitle: 'There are no projects yet, but the workspace is ready to open the first one.',
      emptyFallbackTitle: 'The dashboard stays available even if project loading fails.',
      emptyDescription:
        'The premium experience does not start only when content exists. It starts when the system invites you to create with clarity from minute one.',
      emptyFallbackDescription:
        'You can still create a new project while the data layer recovers. This prevents the main navigation from ending in a 500 error.',
      emptyAction: 'Create the first project',
    },
    project: {
      newEyebrow: 'New project',
      newBack: 'Back to Dashboard',
      newTitle: 'Create the base editorial container',
      newDescription:
        'Creating the project generates the document and cover so you can start working on your content from the first minute.',
      createFormEyebrow: 'New project',
      createFormTitle: 'Create project',
      createFormDescription:
        'Configure the base elements of your book. You can adjust these details later.',
      titleLabel: 'Project title',
      titlePlaceholder: 'Ex. Editorial brand manual 2026',
      sourceDocumentLabel: 'Optional source document',
      sourceDocumentHint:
        'Supports `pdf`, `doc`, `docx`, `txt`, and `md`. If extraction succeeds, the editor starts already seeded with that content.',
      documentModeLabel: 'What do you want to do with this PDF?',
      documentModeFixedPdfTitle: 'Keep original PDF',
      documentModeFixedPdfDesc:
        'The PDF is already designed and laid out. Talent will preserve its pages, cover, typography, images, contents and composition exactly.',
      documentModeFixedPdfRecommended: 'Recommended',
      documentModeEditableTitle: 'Convert to editable document',
      documentModeEditableDesc:
        'Talent will extract the content and convert it into an editable project. The original layout may change.',
      fixedPdfIncludedBadge: 'Included in original PDF',
      fixedPdfIncludedStepBody:
        'This step is already resolved in your original PDF and needs no editing in Talent.',
      fixedPdfPreviewLoading: 'Loading the original PDF…',
      fixedPdfPreviewError: 'The original PDF could not be loaded.',
      fixedPdfExportLabel: 'Download original PDF',
      fixedPdfCompositionNotApplicable: 'Not applicable: this PDF keeps its original composition.',
      fixedPdfDocxUnavailable: 'Requires an editable copy',
      fixedPdfEpubUnavailable: 'Requires an editable copy',
      fixedPdfHtmlUnavailable: 'Requires an editable copy',
      fixedPdfMarkdownUnavailable: 'Requires an editable copy',
      createEditableCopyButton: 'Create editable copy',
      fixedPdfStorageErrorTitle: 'The original PDF could not be preserved.',
      fixedPdfStorageErrorBody:
        'The project was not created, to avoid altering its design. Please try again.',
      importSizeLimitTitle: 'Document size limit',
      importSizeLimitDescription:
        'The maximum allowed size is 50 MB. Files above this limit cannot be imported.',
      importDropTitle: 'Drop your document here',
      importDropHint: 'Or click to choose a compatible file.',
      importStructureHint: 'The project will be created with this structure so you can make only the necessary edits.',
      importChooseAnother: 'Click to choose another file',
      importLocalFallbackWarning:
        'The server could not analyze the file on this attempt, so a local emergency DOCX read was used. You can still create the project.',
      createOptionalManuscriptLabel: 'Manuscript (optional)',
      createOptionalManuscriptHint: 'Upload your document if you have it; otherwise, you can start blank.',
      createOptionalStructureLabel: 'Structure reference (optional)',
      newProjectBaseDocumentTitle: 'Base document',
      newProjectBaseDocumentDescription: 'Your content and structure.',
      newProjectEditorialStyleTitle: 'Editorial style',
      newProjectEditorialStyleDescription: 'Define how your content should look.',
      newProjectStyleNone: 'No reference',
      newProjectStyleNoneDescription: 'Use the project configuration and template.',
      newProjectStyleTalent: 'Talent style',
      newProjectStyleTalentDescription: 'Editorial systems prepared by Talent.',
      newProjectStyleTalentUnavailable: 'Talent styles will be available soon.',
      newProjectStyleSaved: 'My editorial styles',
      newProjectStyleSavedDescription: 'Reuse a saved editorial profile.',
      newProjectStyleReference: 'Create from a reference document',
      newProjectStyleReferenceDescription: 'Analyze its design and composition without copying content.',
      newProjectSavedStylesEmpty: 'You do not have saved editorial styles yet.',
      newProjectCreateFromDocument: 'Create from a document',
      newProjectReferenceTitle: 'Reference document',
      newProjectReferenceDescription: 'We will analyze typography, hierarchy, spacing, margins and composition rules.',
      newProjectReferenceAnalyse: 'Analyze document',
      newProjectReferenceAnalysing: 'Analyzing reference document…',
      newProjectReferenceSelected: 'Selected document',
      newProjectReferenceChange: 'Change',
      newProjectReferenceRemove: 'Remove',
      newProjectReferenceAnalyseError: 'We could not analyze this document. Choose another file or try again.',
      newProjectReferenceWhatWeAnalyse: 'We analyze: typography · hierarchy · sizes · spacing · margins · openings · headers and footers · palette.',
      newProjectReferenceWhatWeDoNotCopy: 'We do not copy: content · text · chapter count · narrative structure.',
      newProjectReferenceProfileDetected: 'Editorial profile detected',
      newProjectReferenceSave: 'Save in My editorial styles',
      newProjectReferenceSaveName: 'Style name',
      newProjectReferenceSaved: 'Style saved',
      newProjectBrandTitle: 'Brand identity',
      newProjectBrandDescription: 'Apply your brand colours, logo and visual rules.',
      newProjectStep1Title: 'Project',
      newProjectStep1Description: 'Define the name of your new editorial project.',
      newProjectSummaryEyebrow: 'Summary',
      newProjectSummaryTitle: 'Project summary',
      newProjectSummaryDescription: 'Review the configuration before opening the editor.',
      newProjectSummaryDocument: 'Document',
      newProjectSummaryTemplate: 'Template',
      newProjectSummaryStyle: 'Style',
      newProjectSummaryBrand: 'Brand',
      newProjectSummaryReady: 'Ready to create',
      newProjectNoBrand: 'No brand manual',
      brandManualLabel: 'Brand manual PDF (optional)',
      brandManualHint:
        'Attach only a brand identity PDF. DOC/DOCX manuscripts belong in Source document; if extraction fails, the project is still created.',
      brandManualAnalyzing: 'Analyzing brand manual…',
      brandManualReady: 'Brand identity analyzed and ready',
      brandManualError: 'Could not analyze brand manual',
      brandManualRemove: 'Remove manual',
      brandComingSoonLabel: 'Coming soon',
      brandComingSoonDescription: 'Brand identity is temporarily disabled. Existing data is preserved and will be available again when the feature is re-enabled.',
      createProjectPreprocessingBlocked: 'Processing documents before creating project…',
      createProjectHint:
        'We will save your choices when creating the project and open the editor with your content.',
      createProjectAction: 'Create project and open editor',
      templateSelectorEyebrow: 'Product template',
      templateSelectorTitle: 'Choose the starting structure',
      templateSelectorDescription:
        'Each template seeds guide chapters and composition rules. Brand is applied later, separately.',
      templateSelectorSelected: 'Selected',
      templateSelectorSelect: 'Select',
      productTemplates: {
        standardBook: {
          name: 'Standard book',
          description:
            'Title page, legal, prologue, chapters and epilogue: the full skeleton of a book ready to write from minute one.',
        },
        technicalManual: {
          name: 'Technical manual',
          description:
            'Numbered sections, reference and appendices, with rules that protect code and long lists on every page.',
        },
        leadMagnet: {
          name: 'Guide / lead magnet',
          description:
            'Short sections and a closing CTA: a guide that reads in one sitting and turns readers into leads.',
        },
        modularCourse: {
          name: 'Modular course',
          description:
            'Modules with lessons and resources already laid out to turn your method into a publishable course product.',
        },
        bundle: {
          name: 'Bundle',
          description:
            'One document with grouped parts to package book, workbook and resources into a single product.',
        },
      },
      cardPremium: 'Premium',
      cardUpdated: 'Updated',
      cardOpenEditor: 'Open editor',
      cardPreview: 'Preview',
      cardDelete: 'Delete',
      cardDeleteConfirm: 'Are you sure you want to delete "{title}"? This action cannot be undone.',
      cardActionsMenu: 'Project actions',
      editorEyebrow: 'Editor',
      editorOpenPreview: 'Open preview',
      editorOpenCover: 'Design cover',
      editorMetaEyebrow: 'Metadata',
      editorLiveEyebrow: 'Live document',
      editorLiveDescription:
        'Editing persists on the canonical document. Preview reads this exact same content.',
      editorTitleLabel: 'Title',
      editorSubtitleLabel: 'Subtitle',
      editorAuthorLabel: 'Author',
      editorChapterLabel: 'Chapter title',
      contentPrimaryEyebrow: 'Next action',
      contentPrimaryTitle: 'Start writing',
      contentPrimaryDescription: 'Open your chapters to work on the manuscript. Rules, metadata and publishing remain available whenever you need them.',
      contentPrimaryAction: 'Open chapters',
      contentAdvancedSummary: 'Metadata, composition and advanced publishing',
      chapterActionEdit: 'Edit chapter',
      chapterActionMoveUp: 'Move chapter up',
      chapterActionMoveDown: 'Move chapter down',
      chapterActionDelete: 'Delete chapter',
      saveChanges: 'Save changes',
      previewEyebrow: 'Preview',
      previewTitle: 'Reading and cover validation',
      previewBackToEditor: 'Back to editor',
      previewOpenCover: 'Open cover studio',
      previewCanvasEyebrow: 'Editorial preview',
      previewCoverEyebrow: 'Current cover',
      editorialMapTitle: 'Editorial map',
      editorialMapDescription: 'Compare the detected source structure, current chapters, and preview page distribution at a glance.',
      editorialMapOriginalColumn: 'Detected document',
      editorialMapChaptersColumn: 'Current chapters',
      editorialMapPagesColumn: 'Preview pages',
      editorialMapGeneratedMeta: 'Automatically generated index',
      editorialMapInferredMeta: 'Block inferred during import',
      editorialMapAddedMeta: 'Added after import',
      editorialMapRemovedMeta: 'Detected in the source, no longer in the chapters',
      editorialMapMergedMeta: 'Merged into a chapter',
      coverEyebrow: 'Cover studio',
      coverTitle: 'Design and save the project cover',
      coverBackEditor: 'Editor',
      coverBackPreview: 'Preview',
      coverFormEyebrow: 'Persistent cover',
      coverTitleLabel: 'Title',
      coverDefaultTitle: 'Project title',
      coverSubtitleLabel: 'Subtitle',
      coverAuthorLabel: 'Author',
      coverPaletteLabel: 'Palette',
      coverBackgroundLabel: 'Background image',
      coverOpacityLabel: 'Image opacity',
      coverAdvancedSyncNotice:
        'An advanced cover already exists. If you save title, subtitle, or author changes here, that content will also update in the advanced editor while preserving its current styling: color, size, spacing, and other visual settings.',
      backCoverAdvancedSyncNotice:
        'An advanced back cover already exists. If you save title, body, or author bio changes here, that content will also update in the advanced editor while preserving its current styling: color, size, spacing, and other visual settings.',
      coverSave: 'Save cover',
      coverNoImage: 'No uploaded image',
      paletteObsidian: 'Obsidian',
      paletteTeal: 'Teal',
      paletteSand: 'Sand',
      importAnalyzing: 'Analyzing document...',
      importReady: 'Ready to import',
      importOcrAppliedLabel: 'Scanned PDF: text recognized via OCR. Declared mode:',
      importOcrBadgeLocal: 'Processed on your device',
      importOcrBadgeService: 'Processed in Anclora’s private cloud',
      importOcrBadgeBrowser: 'Processed in your browser',
      importChaptersDetected: '{count} chapters detected',
      importChapterDetected: '1 chapter detected',
      importStructureDetected: 'Detected structure',
      importTitleDetected: 'Detected title',
      importAuthorDetected: 'Detected author',
      importConfidenceHigh: 'High confidence',
      importConfidenceMedium: 'Medium confidence',
      importConfidenceLow: 'Low confidence',
      importManuscriptTypeLabel: 'Manuscript type',
      importManuscriptTypeEssay: 'Essay',
      importManuscriptTypeGuide: 'Practical guide',
      importManuscriptTypeNovel: 'Novel',
      importManuscriptTypeNonFiction: 'Non-fiction',
      importWarningsLabel: 'Recommended review',
      importParseWarning:
        'The document content could not be analyzed. The project will be created empty so you can start from scratch.',
      importChapterPreviewLabel: 'Detected structure',
      importErrorGeneric: 'Could not analyze the document',
      importLegacyDocConversionError: 'The legacy Word document (.doc) could not be converted. No empty project was created. Save the file as .docx and try again.',
      importFileTooLarge: 'File is too large (max. 50 MB)',
      importFormatUnsupported: 'Format not supported',
      chapterSyncPageNumbers: 'Sync pagination',
      chapterSyncPageNumbersTitle: 'Recalculate the table of contents and footer page numbers',
      chapterSyncPageNumbersHelper:
        'Synchronize the table of contents and footers with the current preview layout.',
      chapterSyncPageNumbersDone: 'Table of contents and pagination synchronized.',
      chapterSyncPageNumbersMissingIndex: 'No table of contents chapter was found to synchronize.',
      coverOpenBackCover: 'Back cover',
      advancedCoverEyebrow: 'Layout',
      advancedCoverLayoutLabel: 'Layout',
      advancedCoverFontLabel: 'Typography',
      advancedCoverAccentLabel: 'Accent color',
      backCoverEyebrow: 'Back cover',
      backCoverTitle: 'Design the project back cover',
      backCoverFormEyebrow: 'Persistent back cover',
      backCoverTitleLabel: 'Author title',
      backCoverBodyLabel: 'Back cover text',
      backCoverBodyPlaceholder: 'Project summary or blurb...',
      backCoverAuthorBioLabel: 'Author bio',
      backCoverSave: 'Save back cover',
      backCoverBackToCover: 'Cover',
      previewExportButton: 'Export HTML',
      previewExportFilename: 'project',
      previewExportPdfButton: 'Export PDF',
      previewExportDocxButton: 'Export Word (.docx)',
      previewExportEpubButton: 'Export EPUB (.epub)',
      previewExportMarkdownButton: 'Export Markdown (.md)',
      coverRenderImage: 'Generate image',
      coverRenderImageDone: 'Image saved',
      coverRenderedImageLabel: 'Rendered image',
      coverSwitchToAdvanced: 'Advanced Editor',
      coverSwitchToBasic: 'Basic Editor',
      coverStudioEyebrow: 'Cover studio',
      coverStudioSimpleSummary: 'Start from a template and adjust the guided content. What you see is what gets exported.',
      coverStudioAdvancedSummary: 'Move and edit every text layer directly on the canvas.',
      coverStudioCanvasLabel: 'Canvas',
      coverStudioTemplateLabel: 'Template',
      coverStudioFieldsLegend: 'Content',
      coverStudioInspectorEmpty: 'Click a text on the canvas to edit it.',
      coverStudioContentLabel: 'Content',
      coverFieldResync: 'Sync with metadata',
      coverStudioAlignLabel: 'Alignment and style',
      coverStudioAlignLeft: 'Align left',
      coverStudioAlignCenter: 'Center',
      coverStudioAlignRight: 'Align right',
      coverStudioAlignJustify: 'Justify',
      coverStudioBold: 'Bold',
      coverStudioItalic: 'Italic',
      coverStudioFontSizeLabel: 'Size',
      coverStudioLineHeightLabel: 'Line height',
      coverStudioCharSpacingLabel: 'Letter spacing',
      coverStudioColorLabel: 'Color',
      coverStudioVisibilityLabel: 'Visibility',
      coverStudioSaveDesign: 'Save Final Design',
      coverStudioSaved: 'Saved',
      stepContent: 'Content',
      stepChapters: 'Chapters',
      stepTemplate: 'Template',
      stepCover: 'Cover',
      stepBackCover: 'Back Cover',
      stepPreview: 'Preview',
      stepCollaborate: 'Collaborate',
      stepAI: 'AI Assistant',
      stepExport: 'Export',
      stepContentDesc: 'Write and structure the main content of your publication.',
      stepChaptersDesc: 'Organize the chapters and hierarchy of your document.',
      stepTemplateDesc: 'Select a premium visual identity for your book.',
      stepCoverDesc: 'Design a striking cover with custom images and palettes.',
      stepBackCoverDesc: 'Configure the back cover and author biography.',
      stepPreviewDesc: 'Validate the final reading experience across different devices.',
      stepCollaborateDesc: 'Manage team and reviewer access to the project.',
      stepAIDesc: 'Enhance your content with smart AI suggestions.',
      stepExportDesc: 'Publish and download your work in multiple professional formats.',
      rulesPanelEyebrow: 'Composition',
      rulesPanelTitle: 'Document rules',
      rulesPanelDescription: 'Control how the engine composes pagination: unbreakable blocks, orphan headings, widows and numbering.',
      rulesPresetLabel: 'Preset',
      rulesPresetDefault: 'Start on the right foot',
      rulesPresetPrint: 'Print layout, no surprises',
      rulesPresetDigital: 'Publish without rejections',
      rulesPresetDefaultDesc: 'Balanced rules, ready to edit and publish with no tweaks.',
      rulesPresetPrintDesc: 'Odd-page chapter starts and page breaks, ready for the printer.',
      rulesPresetDigitalDesc: 'Fluid pagination designed for on-screen reading.',
      rulesKeepTable: 'Never split tables',
      rulesTableFillGap: 'Gap when a table jumps',
      rulesFillGapLeaveSpace: 'Leave space',
      rulesFillGapNextFloat: 'Fill with next paragraph',
      rulesKeepList: 'Never split lists of ≤ N items',
      rulesKeepCode: 'Never split code blocks',
      rulesKeepQuote: 'Never split quotes',
      rulesKeepCallout: 'Never split callouts',
      rulesKeepImageCaption: 'Keep image with its caption',
      rulesKeepWithNext: 'Headings travel with the following content',
      rulesMinLinesAfter: 'Minimum lines after a heading',
      rulesWidowsOrphans: 'Minimum widow/orphan lines',
      rulesChapterOddPage: 'Chapters start on odd (recto) pages',
      rulesPageBreakBeforeChapter: 'Page break before each chapter',
      rulesRestartFigures: 'Restart figure numbering per chapter',
      rulesRestartTables: 'Restart table numbering per chapter',
      rulesPageNumberFormat: 'Page number format',
      rulesFormatDecimal: 'Decimal (1, 2, 3)',
      rulesFormatLowerRoman: 'Lowercase roman (i, ii, iii)',
      rulesFormatUpperRoman: 'Uppercase roman (I, II, III)',
      rulesExportGate: 'When exporting with violations',
      rulesExportGateOff: 'Allow without warnings',
      rulesExportGateWarn: 'Warn',
      rulesExportGateBlock: 'Block export',
      rulesSave: 'Save rules',
      rulesSaved: 'Rules saved',
      compositionSectionPaginationLabel: 'Pagination',
      compositionSectionPaginationDesc: 'Size, margins and page rules',
      compositionSectionTypographyLabel: 'Typography',
      compositionSectionTypographyDesc: 'Fonts, sizes and spacing',
      compositionSectionStructureLabel: 'Structure',
      compositionSectionStructureDesc: 'Chapters, headings and hierarchy',
      compositionSectionNumberingLabel: 'Numbering',
      compositionSectionNumberingDesc: 'Figures and tables',
      compositionSectionExportLabel: 'Export',
      compositionSectionExportDesc: 'Output formats and settings',
      compositionPresetsHeading: 'Composition preset',
      compositionPresetsSubtitle: 'Choose a base configuration and adjust it to your project.',
      compositionResetAction: 'Reset',
      compositionMarginsHeading: 'Margins',
      compositionAppliedTypographyHeading: 'Applied typography settings',
      compositionAppliedTypographySubtitle: 'Quick view of the main settings for this layout.',
      compositionEditTypographyAction: 'Edit typography',
      compositionSave: 'Save composition',
      compositionSaved: 'Composition saved',
      compositionHealthSubtitle: "Results from the document's latest composition.",
      compositionHealthCleanMessage: 'The document composes clean. No layout issues were found. Ready for preview and export.',
      compositionHealthIssuesMessage: 'The document has {count} rule violations. Review them before exporting.',
      compositionPreflightSubtitle: "Platform-specific checks for each channel's requirements.",
      compositionReviewInPreviewAction: 'Review in preview',
      compositionTipTitle: 'Tip',
      compositionTipBody: 'Use the preview to check chapter breaks, widows/orphans and the real look of the pagination.',
      compositionTipDismiss: 'Dismiss tip',
      compositionStructureEmptyMessage: 'No structure has been detected for this document yet.',
      compositionStatViolationsLabel: 'violations',
      compositionStatRecompositionsLabel: 'recompositions',
      healthPanelEyebrow: 'Composition',
      healthPanelTitle: 'Document health',
      healthNoViolations: 'Zero violations. The document composes cleanly.',
      healthViolationsCount: '{count} violations',
      healthViolationPage: 'page {page}',
      healthGoToPreview: 'Open preview',
      preflightTitle: 'Channel pre-flight',
      preflightChannelKdp: 'KDP',
      preflightChannelIngramspark: 'IngramSpark',
      preflightChannelKobo: 'Kobo',
      preflightEmpty: 'No findings. The document is ready for this channel.',
      preflightIssueCount: '{count} findings',
      preflightSeverityError: 'error',
      preflightSeverityWarning: 'warning',
      preflightSeverityInfo: 'info',
      preflightWorkspaceChannelsHeading: 'Publishing channels',
      preflightWorkspaceChannelsSubtitle: 'Validate your publication across every channel',
      preflightWorkspaceChannelKdpDesc: 'Amazon Kindle Direct Publishing',
      preflightWorkspaceChannelIngramDesc: 'Global distribution',
      preflightWorkspaceChannelKoboDesc: 'Kobo Writing Life',
      preflightWorkspaceGenericChannelLabel: 'PDF / EPUB',
      preflightWorkspaceGenericChannelDesc: 'Distribution file',
      preflightWorkspaceStatusReady: 'Ready',
      preflightWorkspaceSummaryHeading: 'Findings summary',
      preflightWorkspaceSummarySubtitle: 'Total across publishing channels',
      preflightWorkspaceStatBlocking: 'blocking',
      preflightWorkspaceStatWarnings: 'warnings',
      preflightWorkspaceStatInfo: 'notes',
      preflightWorkspaceInfoNote: 'Fix the blocking errors to publish your book on the selected channels.',
      preflightWorkspaceIncidencesHeading: 'Findings · {channel}',
      preflightWorkspaceIncidencesSubtitle: 'Review and resolve the findings detected on {channel}',
      preflightWorkspaceFilterAll: 'All',
      preflightWorkspaceFilterErrors: 'Errors',
      preflightWorkspaceFilterWarnings: 'Warnings',
      preflightWorkspaceFilterInfo: 'Info',
      preflightWorkspaceAreaLabel: 'Affected area',
      preflightWorkspaceImpactLabel: 'Impact',
      preflightWorkspaceImpactBlocking: 'Blocks publishing on {channel}',
      preflightWorkspaceImpactWarning: 'Needs review, does not block publishing',
      preflightWorkspaceImpactInfo: 'Improvement suggestion, does not block',
      preflightWorkspaceGoToMetadataAction: 'Go to Metadata',
      preflightWorkspaceGoToCompositionAction: 'Go to Composition',
      preflightWorkspaceViewInPreviewAction: 'View in preview',
      preflightWorkspaceAreaMetadata: 'Metadata',
      preflightWorkspaceAreaStructure: 'Structure',
      preflightWorkspaceAreaAccessibility: 'Accessibility and media',
      preflightWorkspaceReadyHeading: 'Ready to publish',
      preflightWorkspaceReadySubtitle: 'Overall publication status',
      preflightWorkspaceReadyLabel: 'Publishing readiness',
      preflightWorkspaceChecklistHeading: 'Checklist by area',
      preflightWorkspaceChecklistSubtitle: 'Requirements detected automatically in the document',
      preflightWorkspaceChecklistOk: 'Correct',
      preflightWorkspaceNextActionHeading: 'Next action',
      preflightWorkspaceNextActionMetadata: 'Complete metadata',
      preflightWorkspaceNextActionStructure: 'Review composition',
      preflightWorkspaceNextActionAccessibility: 'Review accessibility',
      preflightWorkspaceNextActionBody: 'Fix the error in {area} to continue publishing on {channel}.',
      preflightWorkspaceNextActionEmptyTitle: 'No blockers',
      preflightWorkspaceNextActionEmptyBody: 'No errors are blocking publishing. Review the warnings to polish the publication.',
      preflightRules: {
        'kdp.metadata.title': 'KDP requires a title in the publication metadata.',
        'kdp.metadata.author': 'KDP requires an author in the publication metadata.',
        'kdp.metadata.isbn': 'No ISBN: KDP will assign its own ASIN. Add the ISBN if you have one.',
        'kdp.metadata.language': 'No language declared: KDP uses it for the catalog and readers.',
        'kdp.image.alt': 'Image without alternative text ({src}); KDP requires it in the content.',
        'kdp.image.resolution': 'Very small image ({lines} estimated lines); double-check its resolution before publishing.',
        'kdp.fonts.embed': 'The font “{font}” is not embeddable; the EPUB embeds Liberation and the rest falls back to system fonts.',
        'ingram.metadata.isbn': 'IngramSpark requires your own ISBN to publish.',
        'ingram.metadata.description': 'Description recommended for the IngramSpark distribution record.',
        'ingram.image.packaging': 'Image with a non-packageable source ({src}); upload it as a project asset.',
        'kobo.metadata.title': 'Kobo requires a title in the metadata.',
        'kobo.metadata.author': 'Kobo requires an author in the metadata.',
        'kobo.metadata.language': 'Kobo requires the declared language (EPUB accessibility).',
        'kobo.a11y.imageAlt': 'Image without alternative text ({src}); EPUB accessibility requires it.',
        'kobo.a11y.headingJump': 'Heading hierarchy jump (H{from} → H{to}); it breaks accessible navigation.',
      },
      aiAssistantEyebrow: 'AI assistant',
      aiEthicalCopy: 'Editorial assistant — you decide. AI proposes changes to the document; it never writes directly.',
      aiProposeFix: 'Propose fix',
      aiProposalLoading: 'Generating proposal…',
      aiProposalError: 'The proposal could not be generated.',
      aiProposalStale: 'The document changed since this proposal was generated. Generate it again.',
      aiProposalAccept: 'Accept',
      aiProposalReject: 'Reject',
      aiProposalApplying: 'Applying…',
      aiModeCloud: 'Operation processed in the cloud',
      aiModeLocal: 'Local proposal (heuristics, no cloud)',
      aiAdvisoryBadge: 'Advisory — no auto-fix',
      aiDiffBefore: 'Before',
      aiDiffAfter: 'After',
      aiChangeAdded: 'added',
      aiChangeRemoved: 'removed',
      aiChangeChanged: 'changed',
      aiChangeMoved: 'moved',
      aiNoProposals: 'No automatic proposals for this issue.',
      aiCoherenceButton: 'Check coherence (refs/TOC)',
      aiCoherenceLoading: 'Analyzing coherence…',
      aiCoherenceTitle: 'Reference & TOC coherence',
      aiCoherenceEmpty: 'No coherence issues: live references and TOC are correct.',
      aiIssueBrokenRef: 'Broken reference to "{target}"',
      aiIssueDuplicateHeading: 'Duplicated heading: "{text}"',
      aiIssueMissingChapterHeading: 'Chapter without a level-1 heading',
      aiProvenanceTitle: 'Content provenance',
      aiProvenanceSummary: '{ai} AI blocks · {human} human blocks',
      aiCoAuthorEyebrow: 'AI co-author',
      aiCoAuthorEthicalCopy:
        'Editorial assistant, not a ghostwriter: AI proposes and you decide what goes into your book.',
      aiCoAuthorChapterLabel: 'Chapter',
      aiCoAuthorStyleAction: 'Style rewrite',
      aiCoAuthorArchitectureAction: 'Content architecture',
      aiCoAuthorSummaryAction: 'Derived summary',
      aiCoAuthorNoProposal: 'No proposal: AI returned no valid changes for this action.',
      aiWsTitle: 'AI assistant',
      aiWsTagline: 'AI proposes. You decide what gets applied.',
      aiWsActionsTitle: 'Editorial actions',
      aiWsGroupWriting: 'Writing',
      aiWsGroupDocument: 'Document',
      aiWsGroupFixes: 'Corrections',
      aiWsToolStyle: 'Improve style',
      aiWsToolStyleDesc: 'Improves clarity and flow while keeping the original ideas.',
      aiWsToolArchitecture: 'Reorganize chapter',
      aiWsToolArchitectureDesc: 'Proposes a clearer structure through moves and subheadings.',
      aiWsToolSummary: 'Create summary',
      aiWsToolSummaryDesc: 'Creates a summary chapter derived from the manuscript content.',
      aiWsToolCoherence: 'Review coherence',
      aiWsToolCoherenceDesc: 'Detects broken references, duplicate headings and chapters without a title.',
      aiWsToolFixes: 'Resolve detected problems',
      aiWsToolFixesDesc: 'Proposes fixes for the document composition warnings.',
      aiWsNeedsProvider: 'Requires an AI provider',
      aiWsNeedsEditable: 'This operation requires an editable document.',
      aiWsManuscript: 'Manuscript',
      aiWsTargetsTitle: 'Target',
      aiWsWholeDocument: 'Whole document',
      aiWsApplyTo: 'Apply to',
      aiWsChaptersOne: '1 chapter',
      aiWsChaptersMany: '{count} chapters',
      aiWsWordsMany: '{count} words',
      aiWsWordsOne: '1 word',
      aiWsIdleTitle: 'Select a task to generate a proposal.',
      aiWsIdleBody: 'Every task produces a proposal you review before anything is applied to the document.',
      aiWsRun: 'Generate proposal',
      aiWsRunning: 'Generating proposal…',
      aiWsRunningCloud: 'Cloud processing. This may take a few seconds.',
      aiWsRunningLocal: 'Local document analysis.',
      aiWsRunningTarget: 'Working on {target}',
      aiWsProposalTitle: 'Proposal',
      aiWsChangesTitle: 'Proposed changes',
      aiWsAffected: 'Affected blocks',
      aiWsTargetLabel: 'Target',
      aiWsModeLabel: 'Processing',
      aiWsCloudMode: 'Cloud processing',
      aiWsLocalMode: 'Local analysis, no cloud',
      aiWsChangedOne: '1 block modified',
      aiWsChangedMany: '{count} blocks modified',
      aiWsAddedOne: '1 block added',
      aiWsAddedMany: '{count} blocks added',
      aiWsRemovedOne: '1 block removed',
      aiWsRemovedMany: '{count} blocks removed',
      aiWsMovedOne: '1 block moved',
      aiWsMovedMany: '{count} blocks moved',
      aiWsHeadingsOne: '1 subheading added',
      aiWsHeadingsMany: '{count} subheadings added',
      aiWsNoChanges: 'This proposal does not change the document.',
      aiWsFrontMatter: 'Before the first chapter',
      aiWsKindChanged: 'Modified',
      aiWsKindAdded: 'Added',
      aiWsKindRemoved: 'Removed',
      aiWsKindMoved: 'Moved',
      aiWsAccept: 'Accept changes',
      aiWsReject: 'Reject',
      aiWsApplying: 'Applying…',
      aiWsApplied: 'Changes applied to the document.',
      aiWsRejected: 'Proposal rejected. The document has not changed.',
      aiWsStaleTitle: 'The document has changed since this proposal was generated.',
      aiWsStaleBody: 'This proposal can no longer be applied. Generate a new one or discard it.',
      aiWsRegenerate: 'Regenerate proposal',
      aiWsDiscard: 'Discard',
      aiWsErrorTitle: 'The proposal could not be generated.',
      aiWsRetry: 'Retry',
      aiWsEmpty: 'The AI proposes no changes for this selection.',
      aiWsUnavailableTitle: 'AI assistant not available',
      aiWsUnavailableBody: 'Writing tasks require an AI provider configured on the server. Coherence review remains available.',
      aiWsFixedPdfTitle: 'Fixed-layout document',
      aiWsFixedPdfBody: 'This project uses the original PDF without editing: the AI cannot propose changes on it.',
      aiWsContextTitle: 'Active context',
      aiWsContextProject: 'Project',
      aiWsContextTarget: 'Target',
      aiWsContextSize: 'Size',
      aiWsContextBlocks: '{count} blocks',
      aiWsContextChapters: 'Chapters',
      aiWsContextLanguage: 'Language',
      aiWsContextVoice: 'Editorial voice',
      aiWsVoiceApplied: 'Editorial voice applied',
      aiWsVoiceNone: 'No active brand profile',
      aiWsContextProcessing: 'Processing',
      aiWsProcessingCloud: 'In the cloud',
      aiWsProcessingNone: 'No AI provider',
      aiWsHistoryTitle: 'AI history',
      aiWsHistoryEmpty: 'No AI operation has been applied yet.',
      aiWsHistoryApplied: 'Applied',
      aiWsHistoryBlocksOne: '1 block',
      aiWsHistoryBlocksMany: '{count} blocks',
      aiWsHistoryNote: 'Only accepted operations are recorded.',
      aiWsIssuesTitle: 'Coherence issues',
      aiWsIssuesNone: 'No coherence issues: live references and headings are correct.',
      aiWsIssueWarning: 'Warning',
      aiWsIssueIn: 'In “{where}”',
      aiWsIssueProposalsTitle: 'Proposed fixes',
      aiWsFixesTitle: 'Document problems',
      aiWsFixesEmpty: 'There are no composition warnings the AI can fix.',
      aiWsProposeFix: 'Propose fix',
      aiWsNoFixProposal: 'No automatic proposals for this warning.',
      aiWsTargetsToggle: 'Chapters',
      aiWsContextToggle: 'Actions and context',
      aiWsLiveReady: 'Proposal ready for review.',
      aiWsLiveLoading: 'Generating proposal.',
      aiWsGroupToggle: 'Show or hide {title}',
      aiWsCapabilitiesTitle: 'What the AI can do here',
      aiWsAuditNote: 'Every accepted proposal is recorded for the AI-use disclosure.',
      exWsTitle: 'Export',
      exWsFormatsTitle: 'Output formats',
      exWsFormatsHint: 'Choose the format that suits your book.',
      exWsPdfDesc: 'Final publication for print or distribution.',
      exWsPdfOriginalDesc: 'The project\'s original PDF, unmodified.',
      exWsEpubDesc: 'Reflowable e-book.',
      exWsDocxDesc: 'Editable document.',
      exWsHtmlDesc: 'Interoperable web version.',
      exWsMarkdownDesc: 'Structured content as text.',
      exWsKindFixed: 'Fixed layout',
      exWsKindReflow: 'Reflowable',
      exWsKindEditable: 'Editable',
      exWsKindWeb: 'Web',
      exWsKindText: 'Text',
      exWsUnavailable: 'Not available',
      exWsUnavailableFixedPdf: 'This project keeps the original PDF as a fixed layout.',
      exWsConfigTitle: 'Settings',
      exWsConfigHint: 'Export options for {format}.',
      exWsPageSize: 'Page size',
      exWsPageSizeHint: 'For this export only; it does not change the document.',
      exWsMargins: 'Margins',
      exWsMarginsValue: 'Top {top} · Bottom {bottom} · Left {left} · Right {right} mm',
      exWsTypography: 'Typography',
      exWsTypographyValue: '{size} px · line height {line}',
      exWsCoverRow: 'Front cover',
      exWsBackCoverRow: 'Back cover',
      exWsIncluded: 'Included',
      exWsNumbering: 'Page numbering',
      exWsNumberingOn: 'On',
      exWsNumberingOff: 'Off',
      exWsPdfSourceNote: 'The preview keeps the original document pagination; the PDF is composed with the output settings and may differ.',
      exWsPdfOriginalNote: 'The original PDF will be downloaded byte for byte, without going through composition.',
      exWsEditComposition: 'Edit composition',
      exWsEpubNote: 'Reflowable e-book: it adapts to the reader; it does not copy the printed layout.',
      exWsEpubCoverNote: 'The EPUB cover is a page generated from the book metadata, not the Cover design.',
      exWsEpubNav: 'Navigation',
      exWsEpubNavValue: 'Table of contents with H1–H3 headings',
      exWsDocxNote: 'Editable format; layout may vary depending on the word processor.',
      exWsDocxStructure: 'Headings, paragraphs, lists, tables and images as native elements.',
      exWsHtmlNote: 'Semantic web content; it is not a print view.',
      exWsMarkdownNote: 'Structured text: headings and lists, no visual layout.',
      exWsMetadata: 'Metadata',
      exWsTitleLabel: 'Title',
      exWsAuthorLabel: 'Author',
      exWsLanguageLabel: 'Language',
      exWsIsbnLabel: 'ISBN',
      exWsNotSet: 'Not set',
      exWsEditMetadata: 'Edit in Document data',
      exWsFileName: 'File name',
      exWsCheckTitle: 'Final check',
      exWsCheckHint: 'Review the state of your book before exporting.',
      exWsCheckContent: 'Content',
      exWsCheckContentDetail: '{chapters} chapters · {words} words',
      exWsCheckCover: 'Front cover',
      exWsCheckBackCover: 'Back cover',
      exWsCheckCoverOk: 'Design configured',
      exWsCheckCoverEmpty: 'No design',
      exWsCheckMetadata: 'Metadata',
      exWsCheckFonts: 'Fonts',
      exWsCheckImages: 'Images',
      exWsCheckComposition: 'Composition',
      exWsCheckAi: 'AI use',
      exWsCheckOk: 'No issues',
      exWsCheckIssues: '{count} issues',
      exWsCheckPartial: 'Partial check: the actual image resolution is not verified.',
      exWsAiRequired: 'Declaration required',
      exWsAiNotRequired: 'No declaration required',
      exWsAiUnconfirmed: 'Origin not confirmed',
      exWsReview: 'Review',
      exWsBlocksFormat: 'Blocks {format}',
      exWsFormatIssues: 'Affects {format}',
      exWsReady: 'Ready to export',
      exWsReadyBody: 'Your book is ready to be generated as {format}.',
      exWsReadyWarnings: 'You can export {format}; there are {count} warnings worth reviewing.',
      exWsAttention: 'Needs attention',
      exWsAttentionBody: '{format} is blocked by the document policy while there are {count} errors.',
      exWsErrorsCount: '{count} critical errors',
      exWsErrorsOne: '1 critical error',
      exWsWarningsCount: '{count} warnings',
      exWsWarningsOne: '1 warning',
      exWsExport: 'Export {format}',
      exWsExporting: 'Generating {format}…',
      exWsResultTitle: 'File generated',
      exWsResultVerified: 'Verified',
      exWsResultFailed: 'The generated file did not pass verification and was not downloaded.',
      exWsDownload: 'Download',
      exWsRecentTitle: 'Generated in this session',
      exWsRecentEmpty: 'You have not generated any file in this session yet.',
      exWsErrorTitle: 'Export failed',
      exWsErrorHttp: 'The server responded with an error ({status}).',
      exWsErrorNetwork: 'Could not reach the server.',
      exWsLiveBusy: 'Generating the file.',
      exWsLiveDone: 'File generated and verified.',
      exWsLiveFail: 'The export failed.',
      exWsLaunchTitle: 'Publishing and launch',
      exWsLaunchShow: 'Show publishing and launch',
      exWsVNonEmpty: 'Non-empty content',
      exWsVContentType: 'Correct content type',
      exWsVPdfHeader: 'PDF header',
      exWsVPdfTrailer: 'PDF end marker',
      exWsVPdfPages: 'Pages present',
      exWsVZipPackage: 'Valid package',
      exWsVDocxDocument: 'Main document part',
      exWsVDocxText: 'Text present',
      exWsVEpubMimetype: 'EPUB mimetype',
      exWsVEpubContainer: 'container.xml',
      exWsVEpubPackage: 'OPF package and spine',
      exWsVEpubNavigation: 'Navigation',
      exWsVEpubChapters: 'Chapters',
      exWsVHtmlDocument: 'Complete HTML document',
      exWsVHtmlBody: 'Body with content',
      exWsVMarkdownText: 'Markdown text',
      kdpDisclosureTitle: 'AI content disclosure (KDP)',
      kdpDisclosureRequiredBadge: 'Required: AI-assisted content',
      kdpDisclosureExemptBadge: 'Exempt: 100% human content',
      kdpDisclosureHelper:
        'Paste this text into Amazon KDP’s AI-generated content question when publishing.',
      exportGateBlockedMessage: 'Export blocked: resolve the document violations first.',
      exportGateWarnMessage: 'Warning: the document has {count} composition violations.',
      metadataPanelEyebrow: 'Digital product',
      metadataPanelTitle: 'Publication metadata',
      metadataPanelDescription: 'Injected into the title page, legal page and export, and synced with cover and back cover.',
      metadataIsbnLabel: 'ISBN (optional)',
      metadataDescriptionLabel: 'Description',
      metadataKeywordsLabel: 'Keywords',
      metadataKeywordsHelper: 'Comma separated',
      metadataLanguageLabel: 'Language',
      metadataSave: 'Save metadata',
      metadataSaved: 'Metadata saved',
      brandPanelEyebrow: 'Brand identity',
      brandPanelTitle: 'Brand profile',
      brandPanelDescription:
        'Optional brand theme (palette, typography and proportions) applied to exports. Independent from structure rules.',
      brandSelectLabel: 'Profile applied to the project',
      brandNoneOption: 'No brand profile',
      brandStatusDraft: 'Draft',
      brandStatusActive: 'Active',
      brandStatusDeprecated: 'Deprecated',
      brandActivateAction: 'Activate',
      brandUploadLabel: 'Create profile from identity manual (PDF)',
      brandUploadAction: 'Extract profile',
      brandUploading: 'Extracting…',
      brandSaved: 'Brand profile updated',
      brandVersionLabel: 'version',
      brandWorkspaceIdentityHeading: 'Applied identity',
      brandWorkspaceIdentitySubtitle: 'Brand profile in use on this publication',
      brandWorkspaceSourceLabel: 'Source',
      brandWorkspaceUploadDateLabel: 'Upload date',
      brandWorkspaceChangeProfileAction: 'Change profile',
      brandWorkspaceDisconnectAction: 'Disconnect',
      brandWorkspaceAboutHeading: 'About this profile',
      brandWorkspaceAboutEmpty: 'This profile has no brand rules recorded from the analyzed manual.',
      brandWorkspacePaletteEmpty: 'No declared colors were detected in the analyzed manual.',
      brandWorkspaceTypefaceEmpty: 'This typeface was not detected in the analyzed manual.',
      brandWorkspaceNoProfileTitle: 'No brand identity applied',
      brandWorkspaceNoProfileBody: 'Apply an existing profile or create one from an identity manual PDF.',
      brandWorkspaceVisualSystemHeading: 'Visual system',
      brandWorkspaceVisualSystemSubtitle: 'Identity elements applied to this publication',
      brandWorkspacePaletteHeading: 'Color palette',
      brandWorkspaceTypographyHeading: 'Brand typefaces',
      brandWorkspaceTypographyDisplayCaption: 'Headings and highlights',
      brandWorkspaceTypographyBodyCaption: 'Text and data',
      brandWorkspaceTokensHeading: 'Applied brand tokens',
      brandWorkspaceTokenAccent: 'Accent',
      brandWorkspaceTokenSurface: 'Surface',
      brandWorkspaceTokenText: 'Text',
      brandWorkspaceTokenAccentMuted: 'Secondary accent',
      brandWorkspacePaletteRoleInk: 'Primary',
      brandWorkspacePaletteRolePaper: 'Surface',
      brandWorkspacePaletteRoleAccent: 'Accent',
      brandWorkspacePaletteRoleAccentMuted: 'Secondary accent',
      brandWorkspaceApplicationHeading: 'Applied to the publication',
      brandWorkspaceApplicationSubtitle: 'Real status of the visual identity on each surface',
      brandWorkspaceSurfaceDocument: 'Document',
      brandWorkspaceSurfaceExport: 'Export',
      brandWorkspaceSurfaceCover: 'Cover',
      brandWorkspaceSurfaceBackCover: 'Back cover',
      brandWorkspaceStatusApplied: 'Applied',
      brandWorkspaceStatusNotConnected: 'Not connected',
      brandWorkspaceStatusNone: 'No profile',
      brandWorkspaceDocumentAppliedDesc: 'Typefaces and colors applied to composition',
      brandWorkspaceExportAppliedDesc: 'Profile embedded in PDF and EPUB',
      brandWorkspaceCoverNotConnectedDesc: 'The cover uses its own design studio, independent from the brand profile',
      brandWorkspaceBackCoverNotConnectedDesc: 'The back cover uses its own design studio, independent from the brand profile',
      brandWorkspaceStatusHeading: 'Identity status',
      brandWorkspaceStatusSubtitle: 'Validation of the applied profile',
      brandWorkspaceCheckManualTitle: 'Manual analyzed',
      brandWorkspaceCheckManualBody: '{fileName} processed successfully.',
      brandWorkspaceCheckActiveTitle: 'Active profile',
      brandWorkspaceCheckActiveBodyOk: 'Applied to this publication.',
      brandWorkspaceCheckActiveBodyWarn: 'The applied profile is still a draft.',
      brandWorkspaceCheckSurfacesTitle: '{count} surfaces linked',
      brandWorkspaceCheckSurfacesBody: 'Document and export (PDF, EPUB).',
      brandWorkspaceCheckDecoupledTitle: 'Independent structure rules',
      brandWorkspaceCheckDecoupledBody: "Coexists with the project's layout rules with no conflicts.",
      brandWorkspaceToolsHeading: 'Tools',
      brandWorkspaceToolsSubtitle: 'Manage brand profiles for your publications.',
      brandWorkspaceManageHeading: 'View and apply profiles',
      brandWorkspaceManageEmpty: "You haven't created any brand profile yet.",
      brandWorkspaceApplyAction: 'Apply',
      brandWorkspaceAppliedBadge: 'Applied',
      brandWorkspaceInfoNote: "The visual identity is applied automatically to the project's composition and export.",
      brandWorkspaceUsageLabel: '{percent}% usage',
      brandConfidenceHigh: 'High confidence',
      brandConfidenceMedium: 'Medium confidence',
      brandConfidenceLow: 'Low confidence',
      reimportButton: 'Reimport DOCX',
      reimportDialogTitle: 'Reimport document',
      reimportDialogDescription: 'Upload the revised version of the original file. Content is merged by structure: cover, back cover, rules and manual tweaks are preserved.',
      reimportAnalyzing: 'Analyzing file…',
      reimportConfirmLabel: 'Confirm reimport',
      reimportCancelLabel: 'Cancel',
      reimportSummaryUpdate: '{count} chapters will be updated',
      reimportSummaryAdd: '{count} chapters will be added',
      reimportSummaryKeep: '{count} chapters kept (not in the file)',
      reimportResultTitle: 'Reimport completed',
      reimportDone: 'Close',
      reimportError: 'The file could not be reimported.',
      structureToggleLabel: 'Apply reference structure',
      structureToggleHint:
        'Generates an empty scaffold (parts, chapters and subsections) from the structure of a reference document. It never copies content or voice from the source.',
      structureConfigureAction: 'Configure reference structure',
      structureConfiguredBadge: 'Structure confirmed: {summary}',
      structureDialogTitle: 'Reference structure',
      structureDialogDescription:
        'Upload a reference document or pick a saved profile. You will review the inferred schema before applying it: nothing is applied without your confirmation.',
      structureSourceUploadLabel: 'Upload reference document',
      structureSourceSavedLabel: 'Saved structure profiles',
      structureNoSavedProfiles: 'You have no saved structure profiles yet.',
      structureAnalyzing: 'Analyzing structure…',
      structureConfirmTitle: 'Confirm the inferred schema',
      structureHierarchyLine: 'Hierarchy: {levels} (depth {depth})',
      structureSummaryLine: '{parts} parts · {chapters} chapters · {subsections} subsections',
      structureFunctionMissing: 'not inferred (edit it later)',
      structureConfidencePrefix: 'confidence:',
      structureSaveProfileLabel: 'Save as reusable profile',
      structureProfileNamePlaceholder: 'Profile name',
      structureConfirmAction: 'Confirm structure',
      structureDiscardAction: 'Discard',
      structureError: 'The reference document could not be analyzed.',
      referenceEditorialToggleLabel: 'Use reference editorial profile',
      referenceEditorialToggleHint: 'The document provides style and composition rules. Your manuscript keeps its own structure and content.',
      referenceEditorialConfigureAction: 'Analyze editorial style',
      referenceEditorialTitle: 'Reference editorial profile',
      referenceEditorialDescription: 'We analyzed the document design without copying its content.',
      referenceEditorialStyleTab: 'Editorial style',
      referenceEditorialStructureTab: 'Observed structure',
      referenceEditorialUseAction: 'Use reference style',
      referenceEditorialNoStyle: 'We could not obtain a reliable editorial style.',
      referenceEditorialBody: 'Body typography',
      referenceEditorialHeadings: 'Chapter headings',
      referenceEditorialPage: 'Page and margins',
      referenceEditorialObservedWarning: 'This structure is informational and will not be copied to the new manuscript.',
      referenceEditorialConfidenceHigh: 'High confidence',
      referenceEditorialConfidenceMedium: 'Medium confidence',
      referenceEditorialConfidenceLow: 'Low confidence',
      referenceEditorialSaveLabel: 'Save as reusable profile',
      referenceEditorialSavedProfiles: 'My editorial styles',
      healthRecomposedBadge: 'Recomposed from page {page}',
      healthDiffTitle: 'Changes since last edit',
      healthDiffShift: '{title}: page {from} → {to}',
      healthDiffToc: '{count} TOC entries',
      healthDiffViolations: '{count} new violations',
      healthTelemetrySummary: '{count} recompositions · last {lastMs} ms · avg {avgMs} ms',
      healthRevertLabel: 'Recomposed after your last save in "{chapter}". You can restore the previous content.',
      healthRevertAction: 'Revert',
      healthReverting: 'Reverting…',
      previewModalZoomOut: 'Zoom out',
      previewModalZoomIn: 'Zoom in',
      previewModalSingleView: 'Single page view',
      previewModalSpreadView: 'Two page view',
      previewModalLaptop: 'Laptop (6x9)',
      previewModalTablet: 'Tablet (5.5x8.5)',
      previewModalMobile: 'Mobile (3.7x6.2)',
      previewModalPrevious: 'Previous',
      previewModalNext: 'Next',
      previewModalPage: 'Page',
      previewModalOf: 'of',
      previewModalClose: 'Close',
      previewModalAdvanced: 'Advanced preview',
      previewModalTocShow: 'Show table of contents',
      previewModalTocHide: 'Hide table of contents',
      previewModalTocHeading: 'Table of contents',
      previewModalZoomSlider: 'Preview zoom level',
      previewModalEmptyState: 'No content to display',
      previewModalUntitledProject: 'Untitled project',
      previewModalUntitledChapter: 'Untitled chapter',
      previewModalCoverAlt: 'Preview cover',
      previewModalBackCoverAlt: 'Preview back cover',
      pwTitle: 'Preview',
      pwRailTitle: 'Pages',
      pwModeGroup: 'View mode',
      pwModeDocument: 'Document',
      pwModeSpread: 'Spread',
      pwModeCover: 'Cover',
      pwCoverFront: 'Front cover',
      pwCoverBack: 'Back cover',
      pwCoverSelector: 'Cover surface',
      pwPageLabel: 'Page',
      pwPageOfTotal: 'of {total}',
      pwPrevPage: 'Previous page',
      pwNextPage: 'Next page',
      pwZoomOut: 'Zoom out',
      pwZoomIn: 'Zoom in',
      pwFit: 'Fit',
      pwFitTitle: 'Fit to area',
      pwFullscreen: 'Fullscreen',
      pwExitFullscreen: 'Exit fullscreen',
      pwExport: 'Export',
      pwCompositionTitle: 'Composition',
      pwDestination: 'Reading destination',
      pwDestPrint: 'Print',
      pwDestDesktop: 'Desktop',
      pwDestTablet: 'Tablet',
      pwDestEreader: 'E-reader',
      pwViewPrint: 'Print view',
      pwViewDesktop: 'Desktop view',
      pwViewTablet: 'Tablet view',
      pwViewEreader: 'E-reader view',
      pwFormat: 'Format',
      pwMargins: 'Margins',
      pwMarginTop: 'Top',
      pwMarginBottom: 'Bottom',
      pwMarginInner: 'Inner',
      pwMarginOuter: 'Outer',
      pwMarginsNote: 'Effective composition values. The preview does not change the document.',
      pwPagesSection: 'Pages',
      pwPagesTotal: 'Total',
      pwPagesContent: 'Content pages',
      pwPagesPreliminary: 'Preliminary pages',
      pwPagesCover: 'Front cover',
      pwPagesBackCover: 'Back cover',
      pwPresent: 'Included',
      pwAbsent: 'Not included',
      pwPreflight: 'Pre-flight check',
      pwPfFonts: 'Fonts',
      pwPfImages: 'Images',
      pwPfMetadata: 'Metadata',
      pwPfComposition: 'Composition',
      pwPfSafeArea: 'Safe area and bleed',
      pwPfOk: 'No issues',
      pwPfUnchecked: 'Not checked',
      pwPfPartial: 'Partial check: actual image resolution is not verified in the browser.',
      pwPfFindingsCount: '{count} issues',
      pwPfGoToPage: 'Go to page {page}',
      pwFixedNotice: 'Fixed layout: the original document pagination is kept; the destination only changes the viewing frame.',
      pwRecomposedNotice: 'Recomposed for this destination. The document is not modified.',
      pwSpreadUnavailable: 'Spreads are not available for this destination.',
      pwThumbPage: 'Page {n}',
      pwRailToggle: 'Show pages',
      pwPanelToggle: 'Show composition',
      pwBusy: 'Recomposing…',
      pwStageLabel: 'Preview stage',
      pwEmptyPage: 'Empty page',
      onboardingEyebrow: 'Welcome to your editorial workspace',
      onboardingStepLabel: 'Step {step} of {total}',
      onboardingStep1Title: 'Edit without fear',
      onboardingStep1Body: 'Edit, reorder and rewrite at your own pace: the document recomposes itself with every change.',
      onboardingStep2Title: 'Never an outdated table of contents again',
      onboardingStep2Body: 'TOC and pagination regenerate automatically as you work. Your book is always up to date.',
      onboardingStep3Title: 'Publish without rejections',
      onboardingStep3Body: 'The health panel and document rules watch every detail before export.',
      onboardingNext: 'Next',
      onboardingSkip: 'Skip introduction',
      onboardingDone: 'Got it',
      onboardingClose: 'Close introduction',
      documentDataOpen: 'Document data',
      documentDataModalTitle: 'Document data',
      documentDataModalDescriptionPreCreate:
        'Review the composition detected in the file before creating the project.',
      documentDataModalDescriptionProject: 'Composition, structure and brand of this document.',
      documentDataCloseLabel: 'Close',
      documentDataSourceBadgeVerified: 'Verified in source',
      documentDataSourceBadgeOdt: 'Extracted from ODT',
      documentDataSourceBadgeNotExtracted: 'Not extracted',
      documentDataPlainTextHeading: 'TXT content',
      documentDataPlainTextDescription: 'TXT provides plain text and inferred structure; it does not define typography or page geometry.',
      documentDataLinesLabel: 'Lines',
      documentDataWordsLabel: 'Words',
      documentDataCharactersLabel: 'Characters',
      documentDataEncodingLabel: 'Encoding',
      documentDataSourcePresentationHeading: 'Source presentation',
      documentDataPlainTextPresentation: 'Not defined by TXT',
      documentDataCurrentPresentationHeading: 'Current presentation',
      documentDataTalentDefaultPresentation: 'Effective Anclora Talent values are applied. Origin: Anclora Talent default.',
      documentDataCompositionHeading: 'Composition',
      documentDataFontFamilyLabel: 'Font family',
      documentDataFontSizeLabel: 'Size (pt)',
      documentDataLineHeightLabel: 'Line height',
      documentDataMarginPresetLabel: 'Margin preset',
      documentDataMarginPresetCompact: 'Compact',
      documentDataMarginPresetNormal: 'Normal',
      documentDataMarginPresetSpacious: 'Spacious',
      documentDataMarginPresetBookStyle: 'Book style',
      documentDataMarginPresetMinimal: 'Minimal',
      documentDataMarginPresetCustom: 'Custom',
      documentDataMarginTopLabel: 'Top',
      documentDataMarginBottomLabel: 'Bottom',
      documentDataMarginLeftLabel: 'Left',
      documentDataMarginRightLabel: 'Right',
      documentDataStructureHeading: 'Detected structure',
      documentDataStructureHierarchyLabel: 'Hierarchy',
      documentDataStructureMacroLabel: 'Macro pattern',
      documentDataStructureObservedLabel: 'Observed chapters',
      documentDataReferenceLabel: 'Editorial reference',
      documentDataStructureVerified: 'Verified in source',
      documentDataStructureInferred: 'Inferred from a document',
      documentDataScopeHeading: 'Composition scope',
      documentDataScopeProjectLabel: 'Only this project',
      documentDataScopeGlobalLabel: 'All my projects',
      documentDataOverwriteLabel: 'Overwrite customized projects',
      documentDataBrandHeading: 'Brand',
      documentDataBrandProfileLabel: 'Brand profile',
      documentDataBrandNoneOption: 'No brand',
      documentDataBrandScopeProductLabel: 'This product',
      documentDataBrandScopeAllLabel: 'All my projects',
      documentDataBrandScopeHeading: 'Brand scope',
      documentDataHierarchyHint:
        'Composition resolves as: project > global > system. Brand: explicit > default > none. Brand contributes families and palette; composition contributes size, margins and line height.',
      documentDataCancelLabel: 'Cancel',
      documentDataSaveLabel: 'Save',
      documentDataSavingLabel: 'Saving…',
      documentDataSaveError: 'Could not save. Please try again.',
      documentDataConfirmLabel: 'Confirm',
      documentDataReopenButton: 'Review document data',
      documentDataSummaryHeading: 'Document information',
      documentDataTitleLabel: 'Title',
      documentDataSubtitleLabel: 'Subtitle',
      documentDataAuthorLabel: 'Author',
      documentDataCreatedLabel: 'Created',
      documentDataPagesLabel: 'Pages',
      documentDataChaptersLabel: 'Chapters',
      documentDataUnavailableValue: 'Not specified',
      markdownSourceHeading: 'Source structure',
      markdownSourceDescription: 'Markdown provides content and semantics; visual presentation is applied separately.',
      markdownImportModeHeading: 'How do you want to import this Markdown?',
      markdownModeSourceSemanticTitle: 'Keep Markdown structure',
      markdownModeSourceSemanticDescription: 'Preserve headings, lists, quotes, tables, links and other structure. Visual presentation uses Anclora Talent defaults.',
      markdownModeMaterializedTitle: 'Create formatted document',
      markdownModeMaterializedDescription: 'Turn the Markdown structure into an editorial document with defined typography, margins, sizes and styles.',
      markdownModeRecommended: 'Recommended',
      markdownStructureHeading: 'Semantic structure',
      markdownSourcePresentationHeading: 'Source presentation',
      markdownSourcePresentationNone: 'Not defined by Markdown',
      markdownCurrentPresentationHeading: 'Current presentation',
      markdownDefaultOrigin: 'Anclora Talent default',
      markdownMaterializedOrigin: 'Generated by Anclora Talent',
      markdownMaterializedPresentationHeading: 'Generated presentation',
      markdownStatH1: 'H1', markdownStatH2: 'H2', markdownStatH3: 'H3', markdownStatH4: 'H4',
      markdownStatParagraphs: 'Paragraphs', markdownStatLists: 'Lists', markdownStatBlockquotes: 'Quotes', markdownStatTables: 'Tables',
      markdownStatLinks: 'Links', markdownStatImages: 'Images', markdownStatCode: 'Code', markdownStatFootnotes: 'Footnotes',
      contentPreviewAction: 'Preview',
      contentTabResumen: 'Summary',
      contentTabMetadatos: 'Metadata',
      contentTabComposicion: 'Composition',
      contentTabMarca: 'Brand',
      contentTabPreflight: 'Pre-flight',
      contentTabVersiones: 'Versions',
      contentSaving: 'Saving…',
      contentSaved: 'Saved',
      contentSavedJustNow: 'Saved just now',
      contentSavedMinutesAgo: 'Saved {count} min ago',
      contentSummaryDocumentStateTitle: 'Document status',
      contentSummaryDocumentStateDescription: 'General information about your publication',
      contentSummaryEditAction: 'Edit',
      contentSummaryEditMetadataAction: 'Edit metadata',
      contentSummaryStatsChapter: 'Chapter',
      contentSummaryStatsChapters: 'Chapters',
      contentSummaryStatsWords: 'Words',
      contentSummaryStatsCharacters: 'Characters',
      contentSummaryStatsReadingTime: 'Reading',
      contentSummaryStatsPages: 'Pages',
      contentSummaryCompositionSubtitle: 'Template and layout rules',
      contentSummaryConfigureAction: 'Configure',
      contentSummaryReviewRulesAction: 'Review rules',
      contentSummaryRulePagination: 'Pagination',
      contentSummaryRuleStructure: 'Structural integrity',
      contentSummaryRuleMedia: 'Media & numbering',
      contentSummaryRuleViolations: 'Current violations',
      contentSummaryActiveCount: '{count} active',
      contentSummaryBrandSubtitle: 'Visual identity for this publication',
      contentSummaryBrandEmptyTitle: 'No brand applied',
      contentSummaryBrandEmptyBody: 'Apply a brand profile from the Brand tab.',
      contentSummaryHealthSubtitle: 'Overall publication review',
      contentSummaryHealthMetadataOkTitle: 'Metadata complete',
      contentSummaryHealthMetadataOkBody: 'All essential information is complete.',
      contentSummaryHealthMetadataWarnTitle: 'Metadata incomplete',
      contentSummaryHealthMetadataWarnBody: 'Complete the title, author and subtitle.',
      contentSummaryHealthCompositionOkTitle: 'Composition clear',
      contentSummaryHealthCompositionOkBody: 'No rule violations were found.',
      contentSummaryHealthCompositionWarnTitle: 'Composition: {count} warnings',
      contentSummaryHealthCompositionWarnBody: 'Review the rules with warnings.',
      contentSummaryHealthPreflightOkTitle: 'Ready for preview',
      contentSummaryHealthPreflightOkBody: 'No blockers were found.',
      contentSummaryHealthPreflightWarnTitle: 'Pre-flight: {count} issues',
      contentSummaryHealthPreflightWarnBody: 'Review the issues by channel.',
      contentSummaryPreflightSubtitle: 'Validation for publishing platforms',
      contentSummaryActivityTitle: 'Latest activity',
      contentSummaryActivitySubtitle: "This document's change history",
      contentSummaryActivityEmpty: 'No saved versions yet.',
      contentSummaryViewHistoryAction: 'View history',
      contentSummaryBottomAssistant: 'Editorial assistant',
      contentSummaryBottomCoherence: 'Review coherence',
      contentSummarySaveVersionAction: 'Save version',
      metadataIdentityTitle: 'Publication identity',
      metadataIdentitySubtitle: 'Bibliographic and commercial information about your book.',
      metadataSyncBanner: 'Core data syncs the cover, back cover and export.',
      metadataChangeCoverAction: 'Change cover',
      metadataCoverSyncCaption: 'The cover updates automatically with the metadata.',
      metadataKeywordsChipHelper: 'Add up to 10 keywords.',
      metadataCompletenessTitle: 'Metadata completeness',
      metadataCompletenessSubtitle: 'Complete the information for better visibility.',
      metadataStatusComplete: 'Complete',
      metadataStatusMissing: 'Required',
      metadataStatusPending: 'Pending',
      metadataStatusRecommended: 'Recommended',
      metadataRecommendationsTitle: '{count} recommendations',
      metadataRecommendationsBody: "Complete the pending fields to improve your publication's discoverability.",
      metadataSummaryTitle: 'Publication summary',
      metadataSaveHelper: 'Changes are saved to the project and applied to the cover, back cover and export.',
    },
    filestudio: {
      badgeLocal: 'Processed on your device',
      badgeService: 'Processed in Anclora’s private cloud',
      badgeBrowser: 'Processed in your browser',
      settingsEyebrow: 'Integrations',
      settingsTitle: 'FileStudio — file conversion',
      settingsDescription:
        'Pair the FileStudio Local Agent to convert and post-process files on your own device, without uploading the content.',
      statusLabel: 'Status',
      statusPaired: 'Local Agent paired',
      statusPending: 'Pairing pending',
      statusNone: 'No agent paired',
      pairTitle: 'Pair local agent',
      pairRequestIdLabel: 'Request ID',
      pairRequestIdHint: 'The Local Agent shows it next to the pairing code.',
      pairCodeLabel: '6-digit code',
      pairSubmit: 'Pair',
      pairSubmitting: 'Pairing…',
      pairSuccess: 'Local Agent paired successfully.',
      pairError: 'The pairing could not be completed.',
      optimizeButton: 'Optimize cover (3 sizes)',
      optimizeWorking: 'Sending to FileStudio…',
      optimizeNoCover: 'Generate or upload a cover image first.',
      optimizeSuccess: 'Optimization sent. The derivatives will appear here when done.',
      consentTitle: 'Confirm local processing',
      consentDescription:
        'FileStudio will process this file on your paired device. We declare the operation and the mode before sending anything.',
      consentOperationLabel: 'Operation',
      consentModeLabel: 'Mode',
      consentFileLabel: 'File',
      consentFileCover: 'Project cover',
      consentConfirm: 'Authorize and send',
      consentReject: 'Reject',
      derivativesTitle: 'Generated derivatives',
      derivativesEmpty: 'No derivatives yet. Run the optimization to generate the 3 sizes.',
      derivativeView: 'View',
      operationResizeLabel: 'Resize image to 1600 / 800 / 400 px',
      jobStatus: {
        queued: 'Queued',
        processing: 'Processing',
        completed: 'Completed',
        failed: 'Failed',
        cancelled: 'Cancelled',
        expired: 'Expired',
      },
      errors: {
        unavailable: 'Conversion is not available right now. Please try again later.',
        limitConcurrent: 'You already have 3 jobs in progress. Wait for one to finish.',
        limitDaily: 'You have reached your daily conversion job limit.',
        noCover: 'Generate or upload a cover image first.',
        notFound: 'We could not find this project.',
        pairingCodeInvalid: 'Incorrect code. Check the code shown by the Local Agent.',
        pairingExpired: 'The code has expired. Generate a new one in the Local Agent.',
        deviceRevoked: 'This device has been unlinked. Pair it again to process locally.',
        repairRequired: 'The Local Agent needs to reconnect.',
        operationUnavailable: 'This operation is not available in that mode; we moved it to another processor.',
        uploadTooLarge: 'The file exceeds the maximum size for this processing mode.',
        integrityFailed: 'The result did not pass the integrity check. We are retrying.',
        consentRejected: 'Local processing was rejected on your device. You can retry or choose another mode.',
        agentOffline: 'Your device is offline. The job will wait, or you can process it in the private cloud.',
      },
    },
    launchPack: {
      title: 'Launch pack',
      description:
        'Generates every product format in one operation and records its provenance. If you edit the document afterwards, we flag the outdated assets.',
      generateButton: 'Generate launch pack',
      regenerateButton: 'Regenerate pack',
      generating: 'Generating pack…',
      empty: 'No pack generated yet. Run the generation to create every coordinated format.',
      versionLabel: 'Version {version}',
      staleBadge: 'Outdated',
      pendingBadge: 'In progress',
      viewAsset: 'Open',
      provenanceCompositor: 'Compositor',
      provenanceOriginal: 'Original PDF',
      provenanceService: 'FileStudio · cloud',
      provenanceLocal: 'FileStudio · your device',
      kinds: {
        epub: 'EPUB',
        pdf: 'PDF',
        html: 'HTML',
        markdown: 'Markdown (blog)',
        slides: 'Slides',
        image: 'Image',
        mobi: 'MOBI',
        azw3: 'AZW3',
        audio: 'Audio',
        video: 'Video',
      },
      errors: {
        unavailable: 'The pack could not be generated right now. Please try again later.',
        notFound: 'We could not find this project.',
      },
    },
    publishChannels: {
      title: 'Publish to sales channels',
      description:
        'Generates the product sheet and landing copy from the book itself, creates the draft on Gumroad, or downloads the package ready for manual upload to Hotmart.',
      kitTitle: 'Product sheet & landing copy',
      generateKitButton: 'Generate sheet & copy',
      generatingKit: 'Generating…',
      sheetTab: 'Product sheet',
      landingTab: 'Landing copy',
      copyButton: 'Copy',
      copiedBadge: 'Copied',
      draftDescriptionBadge: 'Draft derived from the first chapter — review before publishing',
      assetsLabel: 'Pack files to upload',
      disclosureLabel: 'AI content declaration',
      gumroadTitle: 'Gumroad',
      gumroadDescription:
        'Creates the product as a draft in your Gumroad account (the API forces draft state; you publish it from their dashboard).',
      gumroadDisabled: 'Channel not enabled on this deployment (GUMROAD_ENABLED).',
      tokenLabel: 'Gumroad access token',
      tokenPlaceholder: 'Paste your access token…',
      saveTokenButton: 'Connect Gumroad',
      savingToken: 'Verifying token…',
      removeTokenButton: 'Disconnect',
      connectedBadge: 'Connected',
      priceLabel: 'Price (cents)',
      pricePlaceholder: '900',
      pushButton: 'Create draft on Gumroad',
      pushing: 'Creating draft…',
      pushSuccessLabel: 'Draft created on Gumroad',
      modeApiBadge: 'API · draft',
      hotmartTitle: 'Hotmart',
      hotmartDescription:
        'Hotmart has no public product-creation API: download the package with the sheet, the copy and the files ready for manual registration.',
      exportButton: 'Download Hotmart package',
      exporting: 'Preparing package…',
      instructionsTitle: 'Manual registration steps',
      modeExportBadge: 'Manual export',
      errors: {
        unavailable: 'The operation could not be completed right now. Please try again later.',
        notFound: 'We could not find this project.',
        notConfigured: 'The server has no credentials encryption key configured.',
        auth: 'The Gumroad token is invalid or was revoked.',
        validation: 'Gumroad rejected the product data. Review the sheet.',
        circuitOpen: 'Gumroad is not responding; we will retry in a few seconds.',
        insufficientContent: 'Not enough analyzed content is available to generate a useful commercial package.',
      },
    },
    collaboration: {
      title: 'Editorial collaboration',
      description:
        'Invite your proofreader and layout designer, comment on concrete blocks of the book, and decide which corrections enter the document.',
      openThreadsBadge: '{count} open threads',
      viewerRoleLabel: 'Your role',
      roleBadges: { author: 'Author', editor: 'Proofreader', designer: 'Layout designer' },
      teamTitle: 'Team with access',
      emptyTeam: 'No collaborators yet. Invite your proofreader or layout designer with a link.',
      revokeButton: 'Revoke access',
      inviteTitle: 'Invite collaborator',
      inviteDescription:
        'Generates an invitation link with a role. The invitee accepts it with their account (or registers for free with that email).',
      inviteEmailLabel: 'Invitee email',
      inviteEmailPlaceholder: 'proofreader@example.com',
      inviteRoleLabel: 'Role',
      inviteButton: 'Generate invitation',
      invitingButton: 'Generating…',
      inviteLinkLabel: 'Link to share (expires in 7 days)',
      copyButton: 'Copy',
      copiedBadge: 'Copied',
      noSeatTollNote:
        'Accepting an invitation never requires a plan or payment from the invitee: the product has no per-seat billing yet.',
      pendingInvitationsTitle: 'Pending invitations',
      invitationExpiresLabel: 'Expires on {date}',
      cancelInvitationButton: 'Cancel',
      commentsTitle: 'Comments per block',
      emptyComments: 'No comments yet. Any role can comment on a block of the book.',
      frontMatterChapter: 'Front matter',
      commentPlaceholder: 'Comment on this block…',
      commentButton: 'Comment',
      replyPlaceholder: 'Reply to the thread…',
      replyButton: 'Reply',
      resolveButton: 'Resolve thread',
      openBadge: 'Open',
      resolvedBadge: 'Resolved',
      resolvedByLabel: 'Resolved by {name}',
      suggestionsTitle: 'Proposed corrections',
      emptySuggestions: 'The proofreader has not proposed corrections yet.',
      proposeButton: 'Propose correction',
      proposeSummaryPlaceholder: 'Summary (e.g. “Typo in the second paragraph”)…',
      proposeTextPlaceholder: 'Corrected block text…',
      proposeSubmitButton: 'Send proposal',
      proposingButton: 'Sending…',
      suggestionStatusBadges: { pending: 'Pending', accepted: 'Accepted', rejected: 'Rejected' },
      decidedByLabel: 'Decided by {name}',
      acceptButton: 'Accept',
      rejectButton: 'Reject',
      wsTeamTitle: 'Team',
      wsMembersOne: '1 member',
      wsOpenThreadsOne: '1 open thread',
      wsPendingSuggestionsOne: '1 pending suggestion',
      wsMembers: '{count} members',
      wsOpenThreads: '{count} open threads',
      wsPendingSuggestions: '{count} pending suggestions',
      wsSummaryLabel: 'Collaboration summary',
      wsInviteCta: 'Invite collaborator',
      wsSoloTeam: 'You are working alone on this project.',
      wsMemberMenu: 'Actions for {name}',
      wsInviteDialogTitle: 'Invite collaborator',
      wsInviteDialogClose: 'Close',
      wsInviteCancel: 'Cancel',
      wsRoleEditorHint: 'Can comment and propose corrections.',
      wsRoleDesignerHint: 'Can comment and collaborate on design decisions.',
      wsInviteEmailInvalid: 'Enter a valid email address.',
      wsInviteCreated: 'Invitation created. Share the link with the invitee.',
      wsLinkCopied: 'Link copied',
      wsCopyLink: 'Copy link',
      wsAllChapters: 'All chapters',
      wsChapterFilter: 'Chapter',
      wsReaderLabel: 'Chapter text',
      wsReaderHint: 'Select a paragraph to see its comments or open a thread.',
      wsReaderAllNote: 'Showing only paragraphs with comments. Pick a chapter to read it in full.',
      wsReaderEmpty: 'This chapter has no commentable text.',
      wsCommentOnBlock: 'Comment',
      wsBlockComments: '{count} comments',
      wsReviewTabs: 'Review',
      wsTabComments: 'Comments',
      wsTabSuggestions: 'Suggestions',
      wsFilterAll: 'All',
      wsFilterOpen: 'Open',
      wsFilterResolved: 'Resolved',
      wsFilterPending: 'Pending',
      wsFilterDecided: 'Decided',
      wsNoOpenComments: 'There are no open comments.',
      wsNoResolvedComments: 'There are no resolved comments.',
      wsNoComments: 'There are no comments.',
      wsNoPendingSuggestions: 'There are no pending suggestions.',
      wsNoSuggestions: 'There are no suggestions yet.',
      wsReplyCount: '{count} replies',
      wsReply: 'Reply',
      wsNewCommentPlaceholder: 'Write a comment…',
      wsSendComment: 'Send comment',
      wsViewInChapter: 'View in chapter',
      wsResolved: 'Resolved',
      wsBlockThreadsHeading: 'Threads on this paragraph',
      wsCloseBlock: 'Clear selection',
      wsBefore: 'Before',
      wsAfter: 'After',
      wsStaleNotice: 'The content has changed since this suggestion was created.',
      wsDecisionQueue: 'Waiting for your decision',
      wsSuggestionIn: 'In {chapter}',
      wsProposeCorrection: 'Propose correction',
      wsProposeCancel: 'Cancel',
      wsNoChangeDetail: 'No change detail.',
      wsYourRole: 'Your role',
      wsCapabilityAuthor: 'You manage the team, resolve threads and decide on suggestions.',
      wsCapabilityEditor: 'You comment and propose corrections; the author decides.',
      wsCapabilityDesigner: 'You comment and collaborate on design decisions.',
      wsFixedPdfNotice: 'This document is a fixed-layout PDF: it has no text blocks to comment on. Team and invitations remain available.',
      wsTeamToggle: 'Show team',
      wsReviewToggle: 'Show review',
      wsOpenProject: 'Open project',
      wsCollabRouteTitle: 'Collaboration',
      wsStatusOpen: 'Open',
      wsPendingStatus: 'Pending',
      invite: {
        title: 'Collaboration invitation',
        description: 'You have been invited to collaborate on an Anclora Talent project.',
        roleLabel: 'Assigned role',
        acceptButton: 'Accept invitation',
        acceptingButton: 'Accepting…',
        acceptedTitle: 'Invitation accepted',
        acceptedDescription: 'You are now part of the project team. No plans or payments: access is immediate.',
        goToDashboardButton: 'Go to dashboard',
      },
      errors: {
        unavailable: 'The operation could not be completed right now. Please try again later.',
        forbidden: 'Your role does not allow this action.',
        notFound: 'We could not find the project or the item.',
        invalid: 'Check the data: fields are missing or invalid.',
        invalidEmail: 'The invitation email is not valid.',
        invalidRole: 'The invitation role is not valid.',
        alreadyCollaborator: 'That email is already part of the project team.',
        expired: 'The invitation has expired. Ask the author for a new one.',
        emailMismatch: 'This invitation is for another email. Sign in with the invited account.',
        alreadyAccepted: 'This invitation was already accepted by another account.',
        stale: 'The document changed since the correction was proposed; the proposal no longer applies.',
      },
    },
    history: {
      title: 'Version history',
      description:
        'Every version stores a full copy of the document. Compare two versions to see what changed per chapter, or restore a previous one without losing history.',
      saveVersionButton: 'Save version',
      savingVersion: 'Saving version…',
      empty: 'No saved versions yet. They are created on chapter saves, reimports, or with “Save version”.',
      versionLabel: 'Version {version}',
      sourceManualSave: 'Saved',
      sourceReimport: 'Reimport',
      sourceRestore: 'Restore',
      compareFrom: 'From',
      compareTo: 'To',
      compareButton: 'Compare',
      comparing: 'Comparing…',
      selectVersions: 'Pick two different versions to compare.',
      diffEmpty: 'No changes between these versions.',
      diffSummary: '{added} added · {removed} removed · {changed} changed · {moved} moved',
      metadataChangedBadge: 'Metadata changed',
      changeAdded: 'Added',
      changeRemoved: 'Removed',
      changeChanged: 'Changed',
      changeMoved: 'Moved',
      unchaptered: 'No chapter',
      restoreButton: 'Restore',
      restoring: 'Restoring…',
      currentBadge: 'Current',
      summaryHeading: 'Summary of changes',
      chaptersLabel: 'Chapters',
      metadataLabel: 'Metadata',
      metadataUnchanged: 'No changes',
      noChanges: 'No changes',
      initialVersionNote: 'This is the initial version: there is no earlier version to compare against.',
      comparisonHeading: 'Comparison of main changes',
      actionsHeading: 'Version actions',
      actionsSubtitle: 'Manage this version of your publication',
      restoreDesc: 'Bring this version back as the main one',
      saveDesc: 'Create a new version with the current changes',
      compareWithOtherAction: 'Compare with another version',
      compareWithOtherDesc: 'Pick two versions to see the differences',
      currentVersionNote: 'This is already the current version.',
      errors: {
        unavailable: 'The operation could not be completed. Please try again later.',
        notFound: 'We could not find this version.',
        unchanged: 'No changes since the last saved version.',
      },
    },
    coverDesignSurface: {
      noSelection: 'Select an element on the canvas to edit its properties.',
      multiSelection: 'Multiple elements selected.',
      addVerticalGuideLabel: 'Add vertical guide',
      addHorizontalGuideLabel: 'Add horizontal guide',
      removeGuideLabel: 'Remove guide (double-click)',
      clearGuidesLabel: 'Clear guides',
      templatesLabel: 'Templates',
      fields: {
        title: 'Title',
        subtitle: 'Subtitle',
        author: 'Author',
        body: 'Synopsis',
        authorBio: 'Author biography',
        addFieldButtonLabel: 'Add field',
      },
      text: {
        contentLabel: 'Content',
        fontFamilyLabel: 'Font',
        fontSizeLabel: 'Size',
        boldLabel: 'Bold',
        italicLabel: 'Italic',
        underlineLabel: 'Underline',
        colorLabel: 'Color',
        alignLeftLabel: 'Align left',
        alignCenterLabel: 'Center',
        alignRightLabel: 'Align right',
        alignJustifyLabel: 'Justify',
        verticalAlignLabel: 'Vertical alignment',
        verticalAlignTopLabel: 'Top',
        verticalAlignMiddleLabel: 'Middle',
        verticalAlignBottomLabel: 'Bottom',
        letterSpacingLabel: 'Letter spacing',
        lineHeightLabel: 'Line height',
        textTransformLabel: 'Case',
        textTransformNone: 'Normal',
        textTransformUppercase: 'UPPERCASE',
        textTransformLowercase: 'lowercase',
        opacityLabel: 'Opacity',
        widthLabel: 'Width',
        heightLabel: 'Height',
        xLabel: 'X',
        yLabel: 'Y',
        rotationLabel: 'Rotation',
      },
      image: {
        replaceLabel: 'Replace image',
        useAsBackgroundLabel: 'Use as background',
        uploadLabel: 'Upload image',
        fitLabel: 'Fit',
        fitCover: 'Cover',
        fitContain: 'Contain',
        fitFill: 'Stretch',
        opacityLabel: 'Opacity',
        grayscaleLabel: 'Black and white',
        brightnessLabel: 'Brightness',
        contrastLabel: 'Contrast',
        saturationLabel: 'Saturation',
        resetFiltersLabel: 'Reset adjustments',
        xLabel: 'X',
        yLabel: 'Y',
        widthLabel: 'Width',
        heightLabel: 'Height',
        rotationLabel: 'Rotation',
      },
      shape: {
        fillLabel: 'Fill',
        strokeLabel: 'Stroke',
        strokeWidthLabel: 'Stroke width',
        opacityLabel: 'Opacity',
        xLabel: 'X',
        yLabel: 'Y',
        widthLabel: 'Width',
        heightLabel: 'Height',
        rotationLabel: 'Rotation',
      },
      background: {
        label: 'Background',
        transparent: 'No background',
        solid: 'Solid',
        gradient: 'Gradient',
        image: 'Image',
        gradientAngleLabel: 'Angle',
        addColorStopButton: 'Add color',
        removeColorStopButton: 'Remove color',
        opacityLabel: 'Opacity',
        fitLabel: 'Fit',
        fitCover: 'Fill',
        fitContain: 'Fit',
        fitOriginal: 'Original',
        scaleLabel: 'Scale',
        rotationLabel: 'Rotation',
        positionXLabel: 'X',
        positionYLabel: 'Y',
        centerLabel: 'Center image',
        resetFrameLabel: 'Reset background',
        convertToImageLabel: 'Convert to layer',
        centerHint: 'Centers the image inside the cover, keeping the current scale.',
        resetHint: 'Restores the background image to its initial position, scale and framing.',
        convertHint: 'Turns the background into a normal image layer that can be ordered with the other elements.',
        layerSectionLabel: 'Layer',
        replaceImageLabel: 'Replace image',
        imageImportHint: 'Only the background image changes. All other layers remain untouched.',
        offCanvasHint: 'The image is outside the cover. Reset the framing.',
        grayscaleLabel: 'Black and white',
      },
      colorPicker: {
        customLabel: 'Custom',
        recentLabel: 'Recent',
        paletteLabel: 'Palette',
        brandColorsLabel: 'Brand colors',
        hexLabel: 'Hex',
      },
      layers: {
        title: 'Layers',
        emptyLabel: 'No elements on the canvas yet.',
        renameLabel: 'Rename',
        showLabel: 'Show',
        hideLabel: 'Hide',
        lockLabel: 'Lock',
        unlockLabel: 'Unlock',
        duplicateLabel: 'Duplicate',
        deleteLabel: 'Delete layer',
        moveUpLabel: 'Move up one position',
        moveDownLabel: 'Move down one position',
        bringToFrontLabel: 'Bring to front',
        coverBackgroundLabel: 'Cover background',
        backCoverBackgroundLabel: 'Back cover background',
        roleBackBody: 'Back cover text',
        sendToBackLabel: 'Send to back',
        untitledText: 'Text',
        untitledImage: 'Image',
        untitledShape: 'Shape',
        roleTitle: 'Title',
        roleSubtitle: 'Subtitle',
        roleAuthor: 'Author',
        roleBody: 'Body',
        roleAuthorBio: 'Author bio',
        backgroundImage: 'Background image',
        lineLabel: 'Line',
        iconLabel: 'Icon',
        overlayLabel: 'Overlay',
      },
      workspace: {
        elements: 'Elements',
        text: 'Text',
        images: 'Images',
        shapes: 'Shapes',
        lines: 'Lines',
        icons: 'Icons',
        backgrounds: 'Backgrounds',
        templates: 'Templates',
        viewAllTemplates: 'View all',
        importCover: 'Import cover',
        importBackCover: 'Import back cover',
        importCoverHint: 'Replaces the cover design and removes its current layers. The imported image becomes a single flat cover.',
        importBackCoverHint: 'Replaces the back-cover design and removes its current layers. The imported image becomes a single flat back cover.',
        importCoverJsonHint: 'Imports only the cover section from this JSON and replaces the current design and layers. The back cover is unchanged.',
        importBackCoverJsonHint: 'Imports only the back-cover section from this JSON and replaces the current design and layers. The cover is unchanged.',
        replaceImportedCoverConfirm: 'This will replace the current design with a flattened image and remove its editable layers. Continue?',
        lowResImageWarning: 'Low resolution: {width} × {height}px. The image was imported anyway.',
        lowResCoverWarning: 'Low resolution: {width} × {height}px. The cover was imported anyway.',
        templateLabel: 'Editorial template',
        selectTemplate: 'Select template',
        canvasLabel: 'Cover canvas',
        backCanvasLabel: 'Back cover canvas',
        properties: 'Properties',
        layers: 'Layers',
        manageLayers: 'Open layer manager',
        canvasOptions: 'View and guides',
        alignObjects: 'Align objects',
        emptyTitle: 'Nothing selected',
        emptyHint: 'Select an element on the canvas or in the layer list to edit its properties.',
        preview: 'Preview',
        backToEditor: 'Back to editor',
        save: 'Save',
        fitToArea: 'Fit to area',
        zoomOut: 'Zoom out',
        zoomIn: 'Zoom in',
        layerCount: '{count} layers',
        layerCountOne: '1 layer',
        moreOptions: 'Layer options',
        drag: 'Drag',
        sectionSpacing: 'Spacing',
        sectionAppearance: 'Appearance',
        sectionLayering: 'Order',
        groupLabel: 'Group',
        ungroupLabel: 'Ungroup',
        distributeHorizontalLabel: 'Distribute horizontally',
        distributeVerticalLabel: 'Distribute vertically',
        selectionCountLabel: 'objects selected',
        flipHorizontalLabel: 'Flip horizontally',
        flipVerticalLabel: 'Flip vertically',
        groupDefaultName: 'Group',
        sectionArrange: 'Align',
        sectionGroup: 'Group',
        sectionPosition: 'Position & size',
        basicModeLabel: 'Basic',
        professionalModeLabel: 'Professional',
        importEditableJson: 'Import JSON',
        exportEditableJson: 'Export JSON',
        exportPng: 'Export PNG',
        exportPngSuccess: 'PNG exported.',
        exportPngError: 'The PNG could not be exported. Check the design images and try again.',
        jsonExported: 'Design exported.',
        jsonImportError: 'The editable JSON design could not be imported.',
        jsonImported: 'The JSON design was imported to this surface.',
        jsonImportPartialSave: 'The cover was saved, but the back cover failed. Import the file again to finish saving both surfaces.',
        preflightLabel: 'Advisory preflight',
        preflightDisclaimer: 'Advisory checks only; this is not print certification and does not replace a production profile.',
        preflightClear: 'No issues were found by the current advisory checks.',
      },
      origin: {
        promptTitle: 'How do you want to start?',
        useOriginalLabel: 'Use original cover',
        useOriginalDescription: 'Use the page exactly as it is in the original document, with nothing added on top.',
        editAsBaseLabel: 'Edit as a base',
        editAsBaseDescription: 'Start from the original page and add elements on top without modifying the original file.',
        createNewLabel: 'Create new',
        createNewDescription: 'Start from scratch or from a template, without using the original page.',
        chooseTemplateLabel: 'Choose a template',
        chooseTemplateDescription: 'Open the editor to choose a ready-made cover design.',
        createFromScratchLabel: 'Start blank',
        createFromScratchDescription: 'Open an empty canvas and design the cover from scratch.',
        rasterizingLabel: 'Preparing the original page…',
        rasterizationError: 'The original PDF could not be read. You can continue in the editor without using that page or try again.',
        continueWithoutChoiceLabel: 'Back to editor without choosing',
        resetToOriginalLabel: 'Reset to the original cover',
        resetToOriginalConfirm: 'This will remove every added element and revert to the original page. Continue?',
        resetToTemplateConfirm: 'This will replace the current design with the selected template. Continue?',
        syncFromMetadataLabel: 'Update from metadata',
        syncFromMetadataConfirm: 'This will replace the current text with the value detected in the document metadata. Continue?',
      },
      toolbar: {
        undoLabel: 'Undo',
        redoLabel: 'Redo',
        snappingLabel: 'Snapping',
        safeAreaLabel: 'Safe area',
        rulersLabel: 'Rulers',
        bleedLabel: 'Bleed (3 mm)',
        gridLabel: 'Grid',
        objectAlignmentLabel: 'Object alignment',
        objectAlignLeftLabel: 'Align object left',
        objectAlignCenterHorizontalLabel: 'Center object horizontally',
        objectAlignRightLabel: 'Align object right',
        objectAlignTopLabel: 'Align object top',
        objectAlignCenterVerticalLabel: 'Center object vertically',
        objectAlignBottomLabel: 'Align object bottom',
        disableSnapHelp: 'Hold Alt/Option while dragging to temporarily disable snapping.',
        zoomOutLabel: 'Zoom out',
        zoomInLabel: 'Zoom in',
        zoomFitLabel: 'Fit to window',
        closeLabel: 'Close',
      },
      studio: {
        basicModeLabel: 'Basic editor',
        advancedModeLabel: 'Advanced editor',
        mobileAdvancedNotice: 'The advanced editor is optimized for larger screens. On this device, some actions may be easier in the basic editor.',
        backToBasicButton: 'Back to basic editor',
        savingLabel: 'Saving…',
        savedLabel: 'Saved',
        saveErrorLabel: 'Error saving',
        saveFinalButton: 'Save final design',
        finalStatusLabel: 'Design finalized',
      },
    },
  },
};

export function resolveLocaleMessages(locale: UiLocale): AppMessages {
  return appMessages[locale];
}
