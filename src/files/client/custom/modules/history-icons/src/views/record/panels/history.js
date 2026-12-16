/************************************************************************
 * This file is part of History Icons for EspoCRM.
 *
 * Copyright (C) 2026 Alexis SANTIN
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 ************************************************************************/

import HistoryPanelView from 'crm:views/record/panels/history';
import {isShown} from 'history-icons:helpers/options';

/**
 * The native History panel, with the icon buttons the Activities panel shows in its header:
 * an envelope (archive an email), then one button per entity that can be logged, with that
 * entity's icon (a calendar for meetings, a phone for calls).
 *
 * The buttons only repeat items of the panel's own menu, which stays unchanged, so they open
 * the same forms with the same rights.
 *
 * Without the buttons (History Icons off, or the buttons hidden for the user), the panel is
 * EspoCRM's own.
 */
class HistoryIconsPanelView extends HistoryPanelView {

    setupActionList() {
        super.setupActionList();

        try {
            if (!isShown(this.getConfig(), this.getPreferences())) {
                return;
            }

            this.setupIconButtons();
        } catch (e) {
            // The native panel keeps working, menu included.
            console.error('History Icons:', e);
        }
    }

    /**
     * Follows the Activities panel's rules: the envelope comes first, an entity without an icon
     * gets no button, and the `activitiesCreateButtonMaxCount` setting (3 by default, 0 for
     * none) caps the number of buttons, so both panels always show the same set.
     *
     * Like the Activities panel's compose button, the envelope always takes the first place,
     * even for users who cannot create emails: the panels container hides it from them
     * (`acl`, `aclScope`), and the slot still counts toward the limit.
     *
     * @private
     */
    setupIconButtons() {
        const maxCount = this.buttonMaxCount;

        if (!maxCount) {
            return;
        }

        const archiveEmail = this.actionList.find(item => item && item.action === 'archiveEmail');

        if (archiveEmail) {
            this.addIconButton({
                action: 'archiveEmail',
                title: archiveEmail.label,
                acl: 'create',
                aclScope: 'Email',
            }, 'Email');
        }

        for (const item of this.actionList) {
            if (this.buttonList.length >= maxCount) {
                break;
            }

            if (!item || item.action !== 'createActivity') {
                continue;
            }

            const scope = item.aclScope;

            if (!scope || !this.getAcl().checkScope(scope, 'create')) {
                continue;
            }

            this.addIconButton({
                action: 'createActivity',
                title: item.text,
                data: Espo.Utils.cloneDeep(item.data || {}),
                acl: 'create',
                aclScope: scope,
            }, scope);
        }
    }

    /**
     * @private
     * @param {Object} button
     * @param {string} scope The entity type whose icon is shown.
     */
    addIconButton(button, scope) {
        const iconClass = this.getMetadata().get(['clientDefs', scope, 'iconClass']);

        if (!iconClass) {
            return;
        }

        const icon = document.createElement('span');

        icon.className = iconClass;

        this.buttonList.push({...button, html: icon.outerHTML});
    }
}

export default HistoryIconsPanelView;
