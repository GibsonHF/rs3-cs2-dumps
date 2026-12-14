//
function script21311(): void {
    switch (int0) {
        case 3: {
            var string0 = "";
            break;
        }
        case 4: {
            if ((STRING_LENGTH(string0) <= 2)) {
                string0 = "";
            };
            break;
        }
    };
    if ((strcmp(varclient_8558, string0) == 0)) {
        return;
    };
    varclient_8558 = string0;
    varclient_8421 = 106692614;
    varclient_8422 = -1;
    if ((IF_FIND(comp(1628, 6)) == 1)) {  // adventure_guide_paths:search_input
        CC_SETTEXT(string0);
    };
    stack(0);
    stack(0);
    script21313();
    return;
}