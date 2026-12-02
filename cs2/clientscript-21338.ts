//
function script21338(): void {
    if ((varclient_8555 == varplayer_13769)) {
        return;
    };
    if (((varbitclient_14888 != varbitplayer_14887) || (varbitclient_14892 != varbitplayer_14891))) {
        if ((varclient_8560 == true)) {
            if ((varbitplayer_14887 != varclient_8561)) {
                varclient_8561 = varbitplayer_14887;
            };
        } else {
            varbitclient_14892 = varbitplayer_14891;
            varbitclient_14888 = varbitplayer_14887;
            varclient_8561 = varbitplayer_14887;
            stack(varbitclient_14888);
            stack(1);
            script21346();
        };
    };
    if ((varbitclient_14890 != varbitplayer_14889)) {
        stack(varbitclient_14888);
        stack(-1);
        stack(varbitplayer_14889);
        stack(varbitclient_14890);
        script21373();
        varbitclient_14890 = varbitplayer_14889;
        stack(varbitclient_14888);
        stack(-1);
        stack(varbitclient_14890);
        stack(-1);
        script21427();
    };
    return;
}