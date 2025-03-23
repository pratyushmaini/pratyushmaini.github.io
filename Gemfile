source 'https://rubygems.org'

gem "github-pages", group: :jekyll_plugins
gem "webrick", "~> 1.7"

group :jekyll_plugins do
  gem 'jekyll-email-protect'
  gem 'jekyll-feed'
  gem 'jekyll-link-attributes'
  gem 'jekyll-paginate-v2'
  gem 'jekyll-scholar'
  gem 'jekyll-sitemap'
  gem 'jekyll-twitter-plugin'
  gem 'jemoji'
  gem 'unicode_utils'
end

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library.
platforms :mingw, :x64_mingw, :mswin, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.1.1", :install_if => Gem.win_platform?

# Lock jekyll-sass-converter to 2.x on Linux-like OSes,
# since 3.x requires LibSass which isn't supported
gem "jekyll-sass-converter", "~> 2.0"
