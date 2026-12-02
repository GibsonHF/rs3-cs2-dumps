//
function script6718(): void {
    var int0 = comp(744, 140);  // loginscreen:login_social_build
    IF_SETONTIMER(callback(), comp(744, 350));  // loginscreen:create
    IF_SETONCLICK(callback(script2944), int0);
    IF_SETONTIMER(callback(), int0);
    LOGIN_RESETREPLY();
    script2954(1);
    return;
}