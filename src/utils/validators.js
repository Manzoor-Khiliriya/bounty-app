// src/validators/bounty.js

export const validateStep1 = (data) => {
    const errors = {};

     if (!data.title || data.title.trim() === "")
      errors.title = "* Please enter a Bounty Title";

    if (!data.description || data.description.trim() === "")
      errors.description = "* Please enter a Bounty Description";

    if (!data.type || data.type.trim() === "")
      errors.type = "* Please select a Bounty Type";

    if (!data.dominant_core || data.dominant_core.trim() === "")
      errors.dominant_core = "* Please select a Dominant Impact Core";

    if (
      data.mode === "physical" &&
      (!data.location || data.location.trim() === "")
    )
      errors.location = "* Please enter the Location";
    return errors;
};

export const validateStep2 = (data) => {
    const errors = {};

    if (!data.reward.amount || data.reward.amount <= 0)
        errors.amount = "* Please enter a valid reward amount greater than 0";

    if (!data.reward.winners || data.reward.winners <= 0)
        errors.winners = "* Number of winners must be at least 1";

    if (
        !data.timeline.expiration_date ||
        data.timeline.expiration_date.trim() === ""
    ) {
        errors.expiration_date =
            "* Please select an expiration date for submissions";
    } else {
        const today = new Date();
        const expDate = new Date(data.timeline.expiration_date.trim());
        today.setHours(0, 0, 0, 0);
        expDate.setHours(0, 0, 0, 0);
        if (expDate < today) {
            errors.expiration_date = "* Expiration date cannot be before today";
        }
    }

    const { days, hours, minutes } = data.timeline.estimated_completion;
    if (days < 1 || days > 31) errors.days = "* Days must be between 1 and 31";
    if (hours < 0 || hours > 23)
        errors.hours = "* Hours must be between 0 and 23";
    if (minutes < 0 || minutes > 59)
        errors.minutes = "* Minutes must be between 0 and 59";

    if (data.hasImpactCertificate) {
        if (!data.impactBriefMessage || data.impactBriefMessage.trim() === "") {
            errors.impactBriefMessage =
                "* Please provide a brief description for the Impact Certificate";
        }
    }


    return errors;
};



export const validateStep3 = (data) => {
    const errors = {};

    if (data.has_backer) {
        if (!data.backer?.name?.trim()) errors.backerName = "* Please enter the Backer Name";
        if (!data.backer?.logoFile && !data.backer?.logoUrl?.trim()) errors.backerLogo = "* Please provide a Backer Logo (File upload or URL)";
    }

    if (!data.terms_accepted) errors.terms_accepted = "* You must accept the Terms & Conditions to proceed";

    return errors;
};


