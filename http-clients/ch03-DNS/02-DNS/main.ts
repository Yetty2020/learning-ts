function getDomainNameFromURL(url: string): string {

  const urlObj = new URL(url)
  // this creates a new URL object
  const hostname = urlObj.hostname;
  //this extracts the hostname
  return hostname
  
}

// don't touch below this line

export { getDomainNameFromURL };
