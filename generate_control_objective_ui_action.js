//Generate Control Objective UI Action
//Code:

function generateControlObjectives() {
    gsftSubmit(null, g_form.getFormElement(), 'generate_co_with_ai');
}

if (typeof window == 'undefined') {
    executeServerAction();
}

function executeServerAction() {
    try {
        // Validate Policy state and permissions

        if (current.isNewRecord() ||
            current.getValue('state') !== 'draft' ||
            !current.canWrite()) {
            gs.addErrorMessage('Control Objectives can only be generated for Draft Policies.');
            action.setRedirectURL(current);
            return;
        }

        // Prepare Subflow inputs

        var inputs = {};
        inputs['polsys_id'] = String(current.getUniqueValue());

        // Trigger Subflow asynchronously

        sn_fd.FlowAPI.getRunner()
            .subflow('sn_compliance.generate_control_objectives_with_ai')
            .inBackground()
            .withInputs(inputs)
            .run();

        gs.addInfoMessage(
            'AI Control Objective generation has been initiated successfully. ' +
            'Please refresh the Control Objectives related list after processing is complete.'
        );

    } catch (ex) {

        var errorMessage = typeof ex.getMessage === 'function' ? ex.getMessage() : (ex.message || String(ex));

        gs.addErrorMessage('AI Control Objective generation failed: ' + errorMessage);
        gs.error('[AI CO Generator] Error: ' + errorMessage);
    }

    action.setRedirectURL(current);
}


//Workspace Client Script:

function onClick(g_form) {

    g_form.submit('generate_co_with_ai');

}
