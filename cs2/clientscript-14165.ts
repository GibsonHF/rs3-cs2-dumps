//
function script14165(): void {
    if ((IF_GETTOP() != 1477)) {
        return;
    };
    if ((script8292(-1, -1) == 1)) {
        if ((IF_GETHIDE(struct_getparam(53986, 3503)) == false)) {
            script20393(1, 8);
        } else {
            script20393(1, 2);
        };
    } else {
        script20393(0, 2);
        script20393(0, 8);
    };
    return;
}