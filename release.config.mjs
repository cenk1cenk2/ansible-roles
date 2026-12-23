export default {
  plugins: [
    ['@cenk1cenk2/semantic-release-config/presets/ansible', { commit: { message: 'chore(release): ${nextRelease.version}' } }],
    '@semantic-release/gitlab'
  ]
}
