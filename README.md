

RegExr
======

# 关于
[RegExr.com](http://regexr.com/) 是一个用于学习、构建和测试正则表达式（Regular Expression）的在线工具。它由 [Grant Skinner](http://twitter.com/gskinner) 以及 [gskinner.com](http://gskinner.com/) 的伙伴们共同创建。

# 功能
* 输入时实时更新匹配结果。
* 支持 JavaScript 与 PHP/PCRE 正则。
* 将鼠标悬停在匹配项或表达式上可查看详情。
* 保存并与他人分享表达式。
* 使用工具（Tools）探索匹配结果。
* 浏览参考手册获取帮助和示例。
* 在编辑器中支持撤销/重做（cmd-Z / Y）。
* 搜索并评价社区表达式。

# 问题与功能请求
请在 [GitHub](https://github.com/gskinner/regexr/issues) 上反馈问题或功能请求。请勿在此提问正则表达式相关问题（请使用 Stack Overflow）。

# 贡献
如果你想为 RegExr.com 贡献代码，欢迎提交 pull request。

请确保代码格式良好，并遵循现有文件中指定的风格。

# 许可证
此版本的 RegExr 基于 GPL v3 许可。如果你希望以其他条款使用源码，欢迎[联系我们](https://gskinner.com)。

# 构建
RegExr 使用 Gulp 管理构建流程。你需要安装 Node 和 Gulp，并通过 `npm install` 安装其他依赖。运行 `gulp`（默认任务）会执行开发构建并启动测试服务器。
