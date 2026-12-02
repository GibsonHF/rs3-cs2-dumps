//
function script15667(int0: number): void {
    SOUND_VORBIS_VOLUME(47738 as vorbis, 1, 0, 180);
    IF_SETONCLICK(callback(script2944), comp(744, 140));  // loginscreen:login_social_build
    IF_SETONTIMER(callback(), comp(744, 140));  // loginscreen:login_social_build
    IF_SETONTIMER(callback(), comp(744, 350));  // loginscreen:create
    if ((LOGIN_INPROGRESS() == 1)) {
        LOGIN_CANCEL();
    };
    LOGIN_RESETREPLY();
    script2954(0);
    script4142(-1);
    script2940(int0);
    return;
}