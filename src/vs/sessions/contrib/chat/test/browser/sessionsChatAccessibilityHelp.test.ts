/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as assert from 'assert';
import { ensureNoDisposablesAreLeakedInTestSuite } from '../../../../../base/test/common/utils.js';
import { getSessionsChatSideChatAccessibilityContent } from '../../browser/sessionsChatAccessibilityHelp.js';

suite('SessionsChatAccessibilityHelp', () => {
	ensureNoDisposablesAreLeakedInTestSuite();

	test('describes the active side chat presentation', () => {
		const transient = getSessionsChatSideChatAccessibilityContent(true);
		const fullChat = getSessionsChatSideChatAccessibilityContent(false);

		assert.deepStrictEqual({
			transientParagraphs: transient.length,
			transientMentionsCard: transient.some(paragraph => paragraph.includes('answer appears in a card')),
			transientConversation: transient.at(-1)?.includes('after they are opened as full chats'),
			fullChatParagraphs: fullChat.length,
			fullChatMentionsCard: fullChat.some(paragraph => paragraph.includes('answer appears in a card')),
			fullChatConversation: fullChat.at(-1)?.includes('Side chats appear as first-level chats.'),
		}, {
			transientParagraphs: 2,
			transientMentionsCard: true,
			transientConversation: true,
			fullChatParagraphs: 1,
			fullChatMentionsCard: false,
			fullChatConversation: true,
		});
	});
});
