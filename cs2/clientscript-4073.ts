//
function script4073(): void {
    SOUND_VORBIS_VOLUME(49697 as vorbis, 1, 0, 185);
    if ((script4597() == 1)) {
        return;
    };
    if ((SSO_AVAILABLE() == 1)) {
        script380(3997);
        unk11627();
        if (BRANCH_EQUALS(2)) {
            unk11653();
            if (BRANCH_GREATER_THAN_OR_EQUALS(1)) {
                stack(varclient_4192);
                stack(varclient_4193);
                unk11449();
            } else {
                LOBBY_ENTERLOBBY_SSO(varclient_4192, varclient_4193);
            };
        } else {
            LOBBY_ENTERLOBBY_SSO(varclient_4192, varclient_4193);
        };
        varclient_3708 = 1;
        IF_SETHIDE(true, comp(744, 94));  // loginscreen:username_input_group_graphic_active
        script15662("Signing in...", -1, 0);
        varclient_1100 = -3;
        IF_SETONTIMER(callback(script2946, 0), comp(744, 174));  // loginscreen:com_174
    } else {
        unk11627();
        if (BRANCH_EQUALS(2)) {
            unk11653();
            if (BRANCH_GREATER_THAN_OR_EQUALS(1)) {
                script380(3997);
                unk11627();
                if (BRANCH_EQUALS(2)) {
                    unk11653();
                    if (BRANCH_GREATER_THAN_OR_EQUALS(1)) {
                        stack(varclient_4192);
                        stack(varclient_4193);
                        unk11449();
                    } else {
                        LOBBY_ENTERLOBBY_SSO(varclient_4192, varclient_4193);
                    };
                } else {
                    LOBBY_ENTERLOBBY_SSO(varclient_4192, varclient_4193);
                };
                varclient_3708 = 1;
                IF_SETHIDE(true, comp(744, 94));  // loginscreen:username_input_group_graphic_active
                script15662("Signing in...", -1, 0);
                varclient_1100 = -3;
                IF_SETONTIMER(callback(script2946, 0), comp(744, 174));  // loginscreen:com_174
            };
        };
    };
    return;
}