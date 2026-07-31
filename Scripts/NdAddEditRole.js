

$(document).ready(function () {
    $('#loading').hide();
    // toggle OPEN / CLOSE
    $("#sh.ADM").click(function () {
        $("tr.row.ADM:nth-child(n)").toggle();
        $("#sh.ADM i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.CDM").click(function () {
        $("tr.row.CDM:nth-child(n)").toggle();
        $("#sh.CDM i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.CRM").click(function () {
        $("tr.row.CRM:nth-child(n)").toggle();
        $("#sh.CRM i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.LOC").click(function () {
        $("tr.row.LOC:nth-child(n)").toggle();
        $("#sh.LOC i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.LRM").click(function () {
        $("tr.row.LRM:nth-child(n)").toggle();
        $("#sh.LRM i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.RAT").click(function () {
        $("tr.row.RAT:nth-child(n)").toggle();
        $("#sh.RAT i").toggleClass('bx-up-arrow-alt');
    });
    $("#sh.SETTLE").click(function () {
        $("tr.row.SETTLE:nth-child(n)").toggle();
        $("#sh.SETTLE i").toggleClass('bx-up-arrow-alt');
    });

    //declare variable of each checkbox items.
    // all items in the row only branch
    var onlyBranchAll = $("input[type='checkbox'][datacheckboxname='OnlyBranch']");
    var onlyBranchList = $("input[type='checkbox'][datacheckboxname='OnlyBranchList_Role']");
    var onlyBranchView = $("input[type='checkbox'][datacheckboxname='OnlyBranchView_Role']");
    var onlyBranchExport = $("input[type='checkbox'][datacheckboxname='OnlyBranchExport_Role']");

    // all items in the row all branch
    var allBranchAll = $("input[type='checkbox'][datacheckboxname='AllBranch']");
    var allBranchList = $("input[type='checkbox'][datacheckboxname='AllBranchList_Role']");
    var allBranchView = $("input[type='checkbox'][datacheckboxname='AllBranchView_Role']");
    var allBranchExport = $("input[type='checkbox'][datacheckboxname='AllBranchExport_Role']");

    // all items in the row of each group report
    var groupAdmAll = $("input[type='checkbox'][datacheckboxname='AllInGroupADM']");
    var groupAdmList = $("input[type='checkbox'][datacheckboxname='ListInGroupADM']");
    var groupAdmView = $("input[type='checkbox'][datacheckboxname='ViewInGroupADM']");
    var groupAdmExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupADM']");

    var groupCdmAll = $("input[type='checkbox'][datacheckboxname='AllInGroupCDM']");
    var groupCdmList = $("input[type='checkbox'][datacheckboxname='ListInGroupCDM']");
    var groupCdmView = $("input[type='checkbox'][datacheckboxname='ViewInGroupCDM']");
    var groupCdmExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupCDM']");

    var groupCrmAll = $("input[type='checkbox'][datacheckboxname='AllInGroupCRM']");
    var groupCrmList = $("input[type='checkbox'][datacheckboxname='ListInGroupCRM']");
    var groupCrmView = $("input[type='checkbox'][datacheckboxname='ViewInGroupCRM']");
    var groupCrmExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupCRM']");

    var groupLocAll = $("input[type='checkbox'][datacheckboxname='AllInGroupLOC']");
    var groupLocList = $("input[type='checkbox'][datacheckboxname='ListInGroupLOC']");
    var groupLocView = $("input[type='checkbox'][datacheckboxname='ViewInGroupLOC']");
    var groupLocExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupLOC']");

    var groupLrmAll = $("input[type='checkbox'][datacheckboxname='AllInGroupLRM']");
    var groupLrmList = $("input[type='checkbox'][datacheckboxname='ListInGroupLRM']");
    var groupLrmView = $("input[type='checkbox'][datacheckboxname='ViewInGroupLRM']");
    var groupLrmExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupLRM']");

    var groupRatAll = $("input[type='checkbox'][datacheckboxname='AllInGroupRAT']");
    var groupRatList = $("input[type='checkbox'][datacheckboxname='ListInGroupRAT']");
    var groupRatView = $("input[type='checkbox'][datacheckboxname='ViewInGroupRAT']");
    var groupRatExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupRAT']");

    var groupSETTLEAll = $("input[type='checkbox'][datacheckboxname='AllInGroupSETTLE']");
    var groupSETTLEList = $("input[type='checkbox'][datacheckboxname='ListInGroupSETTLE']");
    var groupSETTLEView = $("input[type='checkbox'][datacheckboxname='ViewInGroupSETTLE']");
    var groupSETTLEExport = $("input[type='checkbox'][datacheckboxname='ExportInGroupSETTLE']");

    // all items in detail of report
    var detailRowsNotOndemand = $("input[type='checkbox'][datacheckboxname^='Detail']:not([datacheckboxname*='ONDEMAND'])");
    var detailRowsOndemand = $("input[type='checkbox'][datacheckboxname^='Detail'][datacheckboxname*='ONDEMAND']");

    // all item in column List
    var columnAllOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowAll'][datacheckboxname*='ONDEMAND']");
    var columnAllNotOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowAll']:not([datacheckboxname*='ONDEMAND'])");

    var listOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowList'][datacheckboxname*='ONDEMAND']");
    var listNotOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowList']:not([datacheckboxname*='ONDEMAND'])");

    // all item in column View
    var viewOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowView'][datacheckboxname*='ONDEMAND']");
    var viewNotOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowView']:not([datacheckboxname*='ONDEMAND'])");

    // all item in column Export
    var exportOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowExport'][datacheckboxname*='ONDEMAND']");
    var exportNotOndemand = $("input[type='checkbox'][datacheckboxname^='DetailRowExport']:not([datacheckboxname*='ONDEMAND'])");


    // auto checked box by checkboxex items.
    $(document).on('click', '[datacheckboxname]', function () {
        const action = $(this).attr('datacheckboxname');
        var isChecked = $(this).prop("checked");


        //The (All) only branch is clicked then toggle only ONDEMAND
        if (action === "OnlyBranch") {
            // toggle only ONDEMAND
            detailRowsOndemand.prop('checked', isChecked).prop('disabled', false);
            // row เฉพาะสาขา toggle
            onlyBranchList.prop('checked', isChecked).prop('disabled', false);
            onlyBranchView.prop('checked', isChecked).prop('disabled', false);
            onlyBranchExport.prop('checked', isChecked).prop('disabled', false);

            //toggle the row of each Group Head
            toToggleListRoleColumn(isChecked);
            toToggleViewRoleColumn(isChecked);
            toToggleExportRoleColumn(isChecked);

            groupAdmAll.prop('checked', isChecked);
            groupCdmAll.prop('checked', isChecked);
            groupCrmAll.prop('checked', isChecked);
            groupLocAll.prop('checked', isChecked);
            groupLrmAll.prop('checked', isChecked);
            groupRatAll.prop('checked', isChecked);
            groupSETTLEAll.prop('checked', isChecked);

            // disable and unchecked rows are not ONDEMAND
            if (isChecked) {
                detailRowsNotOndemand.prop('checked', false).prop('disabled', true);
                allBranchAll.prop('checked', false);
                allBranchList.prop('checked', false);
                allBranchView.prop('checked', false);
                allBranchExport.prop('checked', false);
            }
            if (!isChecked) {
                detailRowsNotOndemand.prop('checked', false).prop('disabled', false);
            }
        }  //end if The (All) only branch is clicked then toggle only ONDEMAND

        //The only branch list_role column is clicked then toggle only list role ONDEMAND
        if (action === "OnlyBranchList_Role") {
            listOndemand.prop('checked', isChecked).prop('disabled', false); //toggle only ONDEMAND in List Role

            //row of All Branch are not checked.
            allBranchAll.prop('checked', false);
            allBranchList.prop('checked', false);
            allBranchView.prop('checked', false);
            allBranchExport.prop('checked', false);

            toToggleListRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                onlyBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);

                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }

            if (isChecked) {
                if ((onlyBranchView.is(':checked')) && (onlyBranchExport.is(':checked'))) {
                    onlyBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllOndemand.prop('checked', true);
                }
            }

            detailRowsNotOndemand.prop('checked', false).prop('disabled', true);

        } //end The only branch list_role column is clicked

        //The only branch View_role column is clicked then toggle only View role ONDEMAND
        if (action === "OnlyBranchView_Role") {
            viewOndemand.prop('checked', isChecked).prop('disabled', false); //toggle only ONDEMAND in View Role
            allBranchAll.prop('checked', false);
            allBranchList.prop('checked', false);
            allBranchView.prop('checked', false);
            allBranchExport.prop('checked', false); //toggle only ONDEMAND in View Role

            toToggleViewRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                onlyBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);
                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }

            if (isChecked) {
                if ((onlyBranchList.is(':checked')) && (onlyBranchExport.is(':checked'))) {
                    onlyBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllOndemand.prop('checked', true);
                }
            }

            detailRowsNotOndemand.prop('checked', false).prop('disabled', true);
        } //end The only branch View_role column is clicked

        //The only branch Export_Role column is clicked then toggle only Export role ONDEMAND
        if (action === "OnlyBranchExport_Role") {
            exportOndemand.prop('checked', isChecked).prop('disabled', false); //toggle only ONDEMAND in Export Role
            allBranchAll.prop('checked', false);
            allBranchList.prop('checked', false);
            allBranchView.prop('checked', false);
            allBranchExport.prop('checked', false); //toggle only ONDEMAND in Export Role

            toToggleExportRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                onlyBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);
                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }
            if (isChecked) {
                if ((onlyBranchList.is(':checked')) && (onlyBranchView.is(':checked'))) {
                    onlyBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllOndemand.prop('checked', true);
                }
            }
            detailRowsNotOndemand.prop('checked', false).prop('disabled', true);
        } //end The only branch Export_Role column is clicked

        //=== All branch
        // use click row AllBranch + ALL then toggle all exclude ONDEMAND
        if (action === "AllBranch") {
            // toggle exclude ONDEMAND
            detailRowsNotOndemand.prop('checked', true).prop('disabled', false);
            // row ONDEMAND unchecked and disable.
            detailRowsOndemand.prop('checked', false).prop('disabled', true);

            //toggle the row of each Group Head
            allBranchAll.prop('checked', isChecked);
            allBranchList.prop('checked', isChecked);
            allBranchView.prop('checked', isChecked);
            allBranchExport.prop('checked', isChecked);

            toToggleListRoleColumn(isChecked);
            toToggleViewRoleColumn(isChecked);
            toToggleExportRoleColumn(isChecked);

            groupAdmAll.prop('checked', isChecked);
            groupCdmAll.prop('checked', isChecked);
            groupCrmAll.prop('checked', isChecked);
            groupLocAll.prop('checked', isChecked);
            groupLrmAll.prop('checked', isChecked);
            groupRatAll.prop('checked', isChecked);
            groupSETTLEAll.prop('checked', isChecked);

            // disable and unchecked rows are ONDEMAND
            if (isChecked) {
                // row เฉพาะสาขา toggle
                onlyBranchAll.prop('checked', false);
                onlyBranchList.prop('checked', false);
                onlyBranchView.prop('checked', false);
                onlyBranchExport.prop('checked', false);
            }
            if (!isChecked) {
                // row ONDEMAND unchecked and disable.
                detailRowsOndemand.prop('checked', false).prop('disabled', false);
                detailRowsNotOndemand.prop('checked', false).prop('disabled', false);
                onlyBranchAll.prop('disabled', false);
                onlyBranchList.prop('disabled', false);
                onlyBranchView.prop('disabled', false);
                onlyBranchExport.prop('disabled', false);
            }
        } // end if use click row AllBranch + ALL then toggle all exclude ONDEMAND

        //The All branch list_role column is clicked then toggle only list role exclude ONDEMAND
        if (action === "AllBranchList_Role") {
            listNotOndemand.prop('checked', isChecked).prop('disabled', false); //toggle only exclude ONDEMAND in List Role
            listOndemand.prop('checked', false).prop('disabled', true);
            viewOndemand.prop('checked', false).prop('disabled', true);
            exportOndemand.prop('checked', false).prop('disabled', true);
            columnAllOndemand.prop('checked', false).prop('disabled', true);

            toToggleListRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);
                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }
            if (isChecked) {
                if ((allBranchView.is(':checked')) && (allBranchExport.is(':checked'))) {
                    allBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllNotOndemand.prop('checked', true);
                }
            }

            onlyBranchAll.prop('checked', false);
            onlyBranchList.prop('checked', false);
            onlyBranchView.prop('checked', false);
            onlyBranchExport.prop('checked', false);
        } //end The only branch list_role column is clicked

        //The All branch View_role column is clicked then toggle only view role exclude ONDEMAND
        if (action === "AllBranchView_Role") {
            viewNotOndemand.prop('checked', isChecked).prop('disabled', false);; //toggle only exclude ONDEMAND in List Role
            listOndemand.prop('checked', false).prop('disabled', true);
            viewOndemand.prop('checked', false).prop('disabled', true);
            exportOndemand.prop('checked', false).prop('disabled', true);
            columnAllOndemand.prop('checked', false).prop('disabled', true);

            toToggleViewRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);
                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }

            if (isChecked) {
                if ((allBranchList.is(':checked')) && (allBranchExport.is(':checked'))) {
                    allBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllNotOndemand.prop('checked', true);
                }
            }
            onlyBranchAll.prop('checked', false);
            onlyBranchList.prop('checked', false);
            onlyBranchView.prop('checked', false);
            onlyBranchExport.prop('checked', false);
        } //end The only branch view role column is clicked

        //The All branch Export_role column is clicked then toggle only export role exclude ONDEMAND
        if (action === "AllBranchExport_Role") {
            exportNotOndemand.prop('checked', isChecked).prop('disabled', false); //toggle only exclude ONDEMAND in List Role
            listOndemand.prop('checked', false).prop('disabled', true);
            viewOndemand.prop('checked', false).prop('disabled', true);
            exportOndemand.prop('checked', false).prop('disabled', true);
            columnAllOndemand.prop('checked', false).prop('disabled', true);

            toToggleExportRoleColumn(isChecked);
            if (isChecked == false) {
                //AllBranch column List Role is unchecked then All column must be unchecked.
                allBranchAll.prop('checked', false);
                groupAdmAll.prop('checked', false);
                groupCdmAll.prop('checked', false);
                groupCrmAll.prop('checked', false);
                groupLocAll.prop('checked', false);
                groupLrmAll.prop('checked', false);
                groupRatAll.prop('checked', false);
                groupSETTLEAll.prop('checked', false);
                columnAllOndemand.prop('checked', false);
                columnAllNotOndemand.prop('checked', false);
            }

            if (isChecked) {
                if ((allBranchList.is(':checked')) && (allBranchView.is(':checked'))) {
                    allBranchAll.prop('checked', true);
                    groupAdmAll.prop('checked', true);
                    groupCdmAll.prop('checked', true);
                    groupCrmAll.prop('checked', true);
                    groupLocAll.prop('checked', true);
                    groupLrmAll.prop('checked', true);
                    groupRatAll.prop('checked', true);
                    groupSETTLEAll.prop('checked', true);
                    columnAllNotOndemand.prop('checked', true);
                }
            }

            onlyBranchAll.prop('checked', false);
            onlyBranchList.prop('checked', false);
            onlyBranchView.prop('checked', false);
            onlyBranchExport.prop('checked', false);
        } //end The only branch view role column is clicked

        // Group ADM : The item All is clicked.
        if (action === "AllInGroupADM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsADMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsADMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmList.prop('checked', isChecked);
            groupAdmView.prop('checked', isChecked);
            groupAdmExport.prop('checked', isChecked);
        } // end Group ADM row All clicked.

        // Group CDM row All clicked.
        if (action === "AllInGroupCDM") {
            var DetailRowsCDMNotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-CDM-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsCDMOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-CDM-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsCDMOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsCDMNotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupCdmList.prop('checked', isChecked);
            groupCdmView.prop('checked', isChecked);
            groupCdmExport.prop('checked', isChecked);
        } // end Group CDM row All clicked.

        // Group CRM row All clicked.
        if (action === "AllInGroupCRM") {
            var DetailRowsCRMNotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-CRM-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsCRMOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-CRM-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsCRMOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsCRMNotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupCrmList.prop('checked', isChecked);
            groupCrmView.prop('checked', isChecked);
            groupCrmExport.prop('checked', isChecked);
        } // end Group CRM row All clicked.

        // Group LOC row All clicked.
        if (action === "AllInGroupLOC") {
            var DetailRowsLOCNotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-LOC-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsLOCOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-LOC-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsLOCOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsLOCNotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupLocList.prop('checked', isChecked);
            groupLocView.prop('checked', isChecked);
            groupLocExport.prop('checked', isChecked);
        } // end Group LOC row All clicked.

        // Group LRM row All clicked.
        if (action === "AllInGroupLRM") {
            var DetailRowsLRMNotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-LRM-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsLRMOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-LRM-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsLRMOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsLRMNotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupLrmList.prop('checked', isChecked);
            groupLrmView.prop('checked', isChecked);
            groupLrmExport.prop('checked', isChecked);
        } // end Group LRM row All clicked.

        // Group RAT row All clicked.
        if (action === "AllInGroupRAT") {
            var DetailRowsRATNotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-RAT-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsRATOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-RAT-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsRATOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsRATNotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupRatList.prop('checked', isChecked);
            groupRatView.prop('checked', isChecked);
            groupRatExport.prop('checked', isChecked);
        } // end Group RAT row All clicked.

        // Group SETTLE row All clicked.
        if (action === "AllInGroupSETTLE") {
            var DetailRowsSETTLENotOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.includes('-RAT-') && !val.includes('ONDEMAND');
                    });
            var DetailRowsSETTLEOndemand =
                $('input[type="checkbox"][datacheckboxname^="DetailRow"][datacheckboxname*="-SETTLE-"][datacheckboxname*="ONDEMAND"]');

            DetailRowsSETTLEOndemand.prop('checked', isChecked).prop('disabled', false);
            DetailRowsSETTLENotOndemand.prop('checked', isChecked).prop('disabled', false);

            groupSETTLEList.prop('checked', isChecked);
            groupSETTLEView.prop('checked', isChecked);
            groupSETTLEExport.prop('checked', isChecked);
        } // end Group SETTLE row All clicked.

        //#region ADM
        // Group ADM : The item List is clicked.
        if (action === "ListInGroupADM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListADMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListADMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group ADM : The item View is clicked.
        if (action === "ViewInGroupADM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewADMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewADMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group ADM : The item Export is clicked.
        if (action === "ExportInGroupADM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllADMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-ADM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllADMNotOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewADMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewADMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        //#endregion

        //#region CDM
        // Group CDM : The item List is clicked.
        if (action === "ListInGroupCDM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListCDMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCDM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListCDMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCDM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListCDMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-CDM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListCDMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupCdmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group CDM : The item View is clicked.
        if (action === "ViewInGroupCDM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewCDMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCDM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewCDMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCDM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewADMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewADMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group CDM : The item Export is clicked.
        if (action === "ExportInGroupCDM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportCDMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCDM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CDM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportCDMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCDM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsExportCDMMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-ADM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsExportCDMMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group CDM row List clicked.
        //#endregion

        //#region CRM
        // Group CRM : The item List is clicked.
        if (action === "ListInGroupCRM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListCRMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCRM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListCRMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCRM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListCRMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-CRM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListCRMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupCrmAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group CRM : The item View is clicked.
        if (action === "ViewInGroupCRM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewCRMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCRM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewCRMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCRM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewCRMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-CRM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewCRMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group CRM row View clicked.

        // Group CRM : The item Export is clicked.
        if (action === "ExportInGroupCRM") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportCRMNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllCRM =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-CRM-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportCRMNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllCRM.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsExportCRMMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-CRM-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsExportCRMMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupAdmAll.prop('checked', isChecked);
        } // end Group CRM row Export clicked.
        //#endregion

        //#region LOC
        // Group LOC : The item List is clicked.
        if (action === "ListInGroupLOC") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListLOCNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllLOC =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListLOCNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllLOC.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListLOCOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-LOC-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListLOCOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group LOC.
            groupLocAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group LOC : The item View is clicked.
        if (action === "ViewInGroupLOC") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewLOCNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllLOC =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewLOCNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllLOC.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewLOCOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-LOC-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewLOCOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupLocAll.prop('checked', isChecked);
        } // end Group LOC row View clicked.

        // Group LOC : The item Export is clicked.
        if (action === "ExportInGroupLOC") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportLOCNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllLOC =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-LOC-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportLOCNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllLOC.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsExportLOCMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-LOC-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsExportLOCMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupLocAll.prop('checked', isChecked);
        } // end Group LOC row Export clicked.
        //#endregion

        //#region RAT
        // Group RAT : The item List is clicked.
        if (action === "ListInGroupRAT") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListRATNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllRAT =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListRATNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllRAT.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListRATOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-RAT-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListRATOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupRATAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group RAT : The item View is clicked.
        if (action === "ViewInGroupRAT") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewRATNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllRAT =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewRATNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllRAT.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewRATOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-RAT-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewRATOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupRATAll.prop('checked', isChecked);
        } // end Group RAT row View clicked.

        // Group RAT : The item Export is clicked.
        if (action === "ExportInGroupRAT") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportRATNotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllRAT =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-RAT-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportRATNotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllRAT.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsExportRATMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-RAT-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsExportRATMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupRATAll.prop('checked', isChecked);
        } // end Group RAT row Export clicked.
        //#endregion

        //#region SETTLE
        // Group SETTLE : The item List is clicked.
        if (action === "ListInGroupSETTLE") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsListSETTLENotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllSETTLE =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                DetailRowsListSETTLENotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllSETTLE.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsListSETTLEOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowList"][datacheckboxname*="-SETTLE-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsListSETTLEOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupSETTLEAll.prop('checked', isChecked);
        } // end Group ADM row List clicked.

        // Group SETTLE : The item View is clicked.
        if (action === "ViewInGroupSETTLE") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsViewSETTLENotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllSETTLE =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                DetailRowsViewSETTLENotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllSETTLE.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsViewSETTLEOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-SETTLE-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsViewSETTLEOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupSETTLEAll.prop('checked', isChecked);
        } // end Group SETTLE row View clicked.

        // Group SETTLE : The item Export is clicked.
        if (action === "ExportInGroupSETTLE") {
            if (isAllBranchAndOnlyBranchUnchecked()) {   //all items in the row All branch and Only branch are not checked.
                alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
                return false;
            }

            if (isOneOfItemsAllBranchChecked()) {
                // user checked one of items in row All Branch
                // then All report detail of ADM not on-demand are checked.
                var DetailRowsExportSETTLENotOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                var DetailRowsAllSETTLE =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                        .filter(function () {
                            const val = $(this).attr('datacheckboxname') || '';
                            return val.includes('-SETTLE-') && !val.includes('ONDEMAND');
                        });
                DetailRowsExportSETTLENotOndemand.prop('checked', isChecked).prop('disabled', false);
                DetailRowsAllSETTLE.prop('checked', isChecked).prop('disabled', false);
            }
            else {
                // user checked one of items in row Only Branch
                // then All report detail of ADM on-demand are checked.
                var DetailRowsExportSETTLEMOndemand =
                    $('input[type="checkbox"][datacheckboxname^="DetailRowView"][datacheckboxname*="-SETTLE-"][datacheckboxname*="ONDEMAND"]');
                DetailRowsExportSETTLEMOndemand.prop('checked', isChecked).prop('disabled', false);
            }
            // Toggle the items List, View, Export in the Group ADM.
            groupSETTLEAll.prop('checked', isChecked);
        } // end Group SETTLE row Export clicked.
        //#endregion

        // each detail row
        if (action.indexOf("DetailRow") != -1) { //user clicked one of a detail of row.

            var module_name_to_find = action.split('-')[2];
            var itemAllInRow =
                $('input[type="checkbox"][datacheckboxname^="DetailRowAll"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.endsWith("-" + module_name_to_find);
                    });
            var itemListInRow =
                $('input[type="checkbox"][datacheckboxname^="DetailRowList"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.endsWith("-" + module_name_to_find);
                    });
            var itemViewInRow =
                $('input[type="checkbox"][datacheckboxname^="DetailRowView"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.endsWith("-" + module_name_to_find);
                    });
            var itemExportInRow =
                $('input[type="checkbox"][datacheckboxname^="DetailRowExport"]')
                    .filter(function () {
                        const val = $(this).attr('datacheckboxname') || '';
                        return val.endsWith("-" + module_name_to_find);
                    });
            if (action.indexOf("DetailRowAll-") != -1) { //found the user clicked All column of a report.
                //itemAllInRow.prop('checked', isChecked);
                itemListInRow.prop('checked', isChecked);
                itemViewInRow.prop('checked', isChecked);
                itemExportInRow.prop('checked', isChecked);
            }

            if (action.indexOf("DetailRowList-") != -1) { //found the user clicked List column of a report.
                var module_name_to_find = action.split('-')[2];
                //alert("module_name_to_find " + module_name_to_find);
                if (isChecked) {
                    if (((itemViewInRow.prop('checked'))) &&
                        ((itemExportInRow.prop('checked')))) {
                        itemAllInRow.prop('checked', true);
                    }
                }
                if (isChecked == false) {
                    itemAllInRow.prop('checked', false);
                }
            }

            if (action.indexOf("DetailRowView-") != -1) { //found the user clicked List column of a report.
                var module_name_to_find = action.split('-')[2];
                //alert("module_name_to_find " + module_name_to_find);
                if (isChecked) {
                    if (((itemListInRow.prop('checked'))) &&
                        ((itemExportInRow.prop('checked')))) {
                        itemAllInRow.prop('checked', true);
                    }
                }
                if (isChecked == false) {
                    itemAllInRow.prop('checked', false);
                }
            }

            if (action.indexOf("DetailRowExport-") != -1) { //found the user clicked List column of a report.
                var module_name_to_find = action.split('-')[2];
                //alert("module_name_to_find " + module_name_to_find);
                if (isChecked) {
                    if (((itemViewInRow.prop('checked'))) &&
                        ((itemListInRow.prop('checked')))) {
                        itemAllInRow.prop('checked', true);
                    }
                }
                if (isChecked == false) {
                    itemAllInRow.prop('checked', false);
                }
            }
        }//end action.indexOf("DetailRow")

        //inside function            
        function isOneOfItemsAllBranchChecked() {
            if ((allBranchAll.prop("checked")) ||
                (allBranchList.prop("checked")) ||
                (allBranchView.prop("checked")) ||
                (allBranchExport.prop("checked"))) {
                return true; //user checked one of items in row All Branch.
            }
            return false; //user checked one of items in row Only Branch.
        }

        function toToggleListRoleColumn(isChecked) {
            //column of List in each Group Head are toggled.
            groupAdmList.prop('checked', isChecked);
            groupCdmList.prop('checked', isChecked);
            groupCrmList.prop('checked', isChecked);
            groupLocList.prop('checked', isChecked);
            groupLrmList.prop('checked', isChecked);
            groupRatList.prop('checked', isChecked);
            groupSETTLEList.prop('checked', isChecked);
        }

        function toToggleViewRoleColumn(isChecked) {
            //column of List in each Group Head are toggled.
            groupAdmView.prop('checked', isChecked);
            groupCdmView.prop('checked', isChecked);
            groupCrmView.prop('checked', isChecked);
            groupLocView.prop('checked', isChecked);
            groupLrmView.prop('checked', isChecked);
            groupRatView.prop('checked', isChecked);
            groupSETTLEView.prop('checked', isChecked);
        }

        function toToggleExportRoleColumn(isChecked) {
            //column of List in each Group Head are toggled.
            groupAdmExport.prop('checked', isChecked);
            groupCdmExport.prop('checked', isChecked);
            groupCrmExport.prop('checked', isChecked);
            groupLocExport.prop('checked', isChecked);
            groupLrmExport.prop('checked', isChecked);
            groupRatExport.prop('checked', isChecked);
            groupSETTLEExport.prop('checked', isChecked);
        }

    }); //end .on click

    function isAllBranchAndOnlyBranchUnchecked() {
        if ((onlyBranchAll.prop("checked") == false) &&
            (onlyBranchList.prop("checked") == false) &&
            (onlyBranchView.prop("checked") == false) &&
            (onlyBranchExport.prop("checked") == false) &&
            (allBranchAll.prop("checked") == false) &&
            (allBranchList.prop("checked") == false) &&
            (allBranchView.prop("checked") == false) &&
            (allBranchExport.prop("checked") == false)) {
            return true; //all items in the row All branch and Only branch are not checked.
        }
        else {
            return false;
        }
    } //isAllBranchAndOnlyBranchUnchecked

    var NdAddRoleSelectedUrl = $('#NdAddRoleSelectedUrl').val(); //get url from hidden field for ajax function.
    var NdRoleManagementUrl = $('#NdRoleManagementUrl').val();

    $("#btnSave").click(function () {
        var someObj = {};
        someObj.chkGranted = [];//checked
        someObj.chkDenied = [];//uncheck
        var cmd = $(this).val(); //Save or Edit from the button value in Add or Edit page.

        $("input:checkbox").each(function () {
            if ($(this).is(":checked")) {
                someObj.chkGranted.push($(this).attr("class"));
            } else {
                someObj.chkDenied.push($(this).attr("class"));
            }
        });
        $('#loading').show();
        if ($('#radio_button').is(':checked')) { alert("it's checked"); }
        var rn = $('#roleName').val();
        var chk = $('.role').is(':checked');
        var _role = $("input[name='_role']:checked").val();//$('.role').val();
        if (rn == "") {
            alert("โปรดระบุชื่อ Role");
            $('#loading').hide();
            return false;
        }
        if (isAllBranchAndOnlyBranchUnchecked()) {
            alert("กรุณาเลือก ทุกสาขา หรือ เฉพาะสาขา อย่างใดอย่างหนึ่ง");
            $('#loading').hide();
            return false;
        }
        else {
            $.ajax({
                type: "post",
                url: NdAddRoleSelectedUrl,
                data: { cmdButton: cmd, roleName: rn, role: _role, chkGranted: someObj.chkGranted, chkDenied: someObj.chkDenied },
                datatype: "json",
                traditional: true,
                success: function (data) {
                    $('#loading').hide();
                    if (data.Result == "Duplicate RoleName") {
                        alert("Role Name ซ้ำ");
                    }
                    else {
                        alert("เพิ่ม Role " + rn + " สำเร็จ");
                        location.href = NdRoleManagementUrl;
                    }
                }
            });//end ajax
        }
    });

    $("#btnCancel").click(function () {
        var cmd = "Cancel";
        //uncheck
        //$('#loading').show();
        var rn = $('#roleName').val();
        var _role = $("input[name='_role']:checked").val();//$('.role').val();
        $.ajax({
            type: "post",
            url: NdAddRoleSelectedUrl, /* '@Url.Action("NdAddRoleSelected", "Administrator")', */
            data: { cmdButton: cmd, roleName: rn, role: _role, chkGranted: null, chkDenied: null },
            datatype: "json",
            traditional: true,
            success: function (data) {
                location.href = NdRoleManagementUrl; /* '@Url.Action("NdRoleManagement", "Administrator")'; */
            }
        });//end ajax
    }); //end btnCancel

    //4=HQ Admin, 5=Branch Admin, 6=HQ, 2=Branch
    $('input[name="_role"]').change(function () {
        switch ($(this).val()) {
            case "2":
            case "6":
                $('input:checkbox').prop('checked', false);
                $('input:checkbox').prop('disabled', false);
                $('#IND.check_row').click();
                break;
            case "4":
            case "5":
                $('input:checkbox').prop('checked', false);
                $('input:checkbox').prop('disabled', false);
                $('#R02.check_row').click();
                $('#R03.check_row').click();
                $('#IND.check_row').click();
                break;
            default:
                $('input:checkbox').prop('checked', false);
                $('input:checkbox').prop('disabled', false);
                break;
        }
        //if ($(this).val() === 'yes') {
        //    $('#myCheckbox').prop('checked', true);
        //} else {
        //    $('#myCheckbox').prop('checked', false);
        //}
    });

}); //end document.ready.


