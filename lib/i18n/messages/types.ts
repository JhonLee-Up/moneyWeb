export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  language: {
    label: string;
    zh: string;
    ru: string;
    kk: string;
  };
  nav: {
    home: string;
    products: string;
    faq: string;
    privacy: string;
    terms: string;
    applyNow: string;
    download: string;
  };
  footer: {
    copyright: string;
  };
  home: {
    badge: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    structureTitle: string;
    structureItems: string[];
    highlightItems: Array<{
      title: string;
      description: string;
    }>;
    trustEyebrow: string;
    trustTitle: string;
    trustDescription: string;
  };
  pages: {
    products: {
      eyebrow: string;
      title: string;
      description: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      description: string;
      items: string[];
      placeholderAnswer: string;
    };
    privacy: {
      eyebrow: string;
      title: string;
      description: string;
    };
    terms: {
      eyebrow: string;
      title: string;
      description: string;
    };
    download: {
      eyebrow: string;
      title: string;
      description: string;
      openApp: string;
      tryWebFlow: string;
    };
  };
  flow: {
    login: {
      eyebrow: string;
      title: string;
      description: string;
      phoneLabel: string;
      phonePlaceholder: string;
      submitIdle: string;
      submitPending: string;
      secondaryText: string;
      secondaryLink: string;
      toastTitle: string;
      toastDescription: string;
    };
    register: {
      eyebrow: string;
      title: string;
      description: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      agreement: string;
      submitIdle: string;
      submitPending: string;
      secondaryText: string;
      secondaryLink: string;
      toastTitle: string;
      toastDescription: string;
    };
    otp: {
      eyebrow: string;
      title: string;
      description: string;
      codeLabel: string;
      codePlaceholder: string;
      hint: string;
      submitIdle: string;
      submitPending: string;
      successTitle: string;
      successDescription: string;
      errorTitle: string;
      errorDescription: string;
    };
    loan: {
      eyebrow: string;
      title: string;
      description: string;
      amountLabel: string;
      amountPlaceholder: string;
      periodLabel: string;
      periodPlaceholder: string;
      saveIdle: string;
      savePending: string;
      nextStep: string;
      toastTitle: string;
      toastDescription: string;
    };
    application: {
      eyebrow: string;
      title: string;
      description: string;
      nationalIdLabel: string;
      nationalIdPlaceholder: string;
      monthlyIncomeLabel: string;
      monthlyIncomePlaceholder: string;
      employerNameLabel: string;
      employerNamePlaceholder: string;
      submitIdle: string;
      submitPending: string;
      viewResult: string;
      toastTitle: string;
      toastDescription: string;
    };
    result: {
      eyebrow: string;
      title: string;
      description: string;
      continue: string;
      backToSite: string;
    };
    openApp: {
      eyebrow: string;
      title: string;
      description: string;
      downloadApp: string;
      returnHome: string;
    };
  };
};
