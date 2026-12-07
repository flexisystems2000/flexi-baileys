# Project Notice & Maintenance Policy

## Attribution and Credits

I have noticed an increasing number of projects using code from this fork without providing proper credit or attribution. In some cases, the original project identity and attribution have been removed or replaced with someone else's name, making it appear as though the work originated from them.

I want to make one thing clear: I have no objection to people forking, modifying, renaming, or building upon this project. That is part of what makes open-source software valuable.

However, removing the original credits and presenting someone else's work as your own is something I cannot simply overlook.

A considerable amount of time, effort, and thought has gone into the modifications and improvements made to this fork. Seeing that work reused without acknowledgment is genuinely disappointing.

**Please respect the original authors and maintain proper attribution when using, redistributing, or building upon this project's code.** Always comply with the applicable license terms.

## Future Development

Due to these circumstances, I have decided to discontinue further custom development of this fork after version **0.5.3**.

This does not mean the repository is being abandoned. Instead, its maintenance will be limited to following the upstream [Baileys](https://github.com/WhiskeySockets/Baileys) repository.

Future updates will primarily focus on:

- Keeping the fork synchronized with upstream Baileys.
- Updating `WAProto` when necessary.
- Updating the default socket version when necessary.

No further custom features, major modifications, or independent development efforts are planned beyond version 0.5.3.

## A Final Note

This decision was not made lightly. I genuinely enjoyed working on this project and improving it in my own way.

However, open-source collaboration should be built on mutual respect, not on taking someone else's efforts while erasing their contributions.

Thank you to everyone who has used this project, supported its development, and given proper credit along the way.

Your appreciation has meant more than you might realize.

## Native Channel Question implementation attribution

The native Channel Question message construction and Channel question metadata handling in
`lib/Utils/messages.js` and `lib/Socket/messages-send.js` were adapted from
[Elaina Baileys](https://github.com/rexxzyid/elaina-baileys), an MIT-licensed Baileys
distribution. The following copyright and license notice is retained for those adapted
portions:

MIT License

Copyright (c) 2025 Rajeh Taher/WhiskeySockets
Copyright (c) 2026 rexxhayanasi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
