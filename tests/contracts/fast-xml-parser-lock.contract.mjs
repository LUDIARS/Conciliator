export default {
  post: (entry) => {
    const version = /^5\.(\d+)\.(\d+)$/.exec(entry?.version ?? "");
    return (version !== null && (
      Number(version[1]) > 12 ||
      (Number(version[1]) === 12 && Number(version[2]) >= 1)
    )) || "Lockfile must resolve fast-xml-parser to a patched 5.x release";
  },
};
